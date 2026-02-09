/**
 * AI GATEWAY
 * 
 * Single entry point for all AI/LLM calls.
 * Enforces role-based restrictions and validation.
 */

import { AIGatewayRequest, AIGatewayResponse, AIRole } from './types';
import { logger } from '@/lib/utils/logger';

// Extended request type for router integration (includes provider and model)
interface ExtendedAIGatewayRequest extends AIGatewayRequest {
  provider?: 'openai' | 'gemini' | 'perplexity';
  model?: string;
  test_mode?: boolean; // If true, disable fallbacks and return real errors
  skip_validation?: boolean; // If true, skip forbidden pattern validation (useful for raw data/JSON)
}

/**
 * AI Gateway
 */
export class AIGateway {
  private readonly FORBIDDEN_PATTERNS = [
    'best career',
    'you should',
    'you must',
    'recommended career',
    'perfect fit',
    'guaranteed success',
    'will succeed',
    'will fail',
    'personality type',
    'diagnosis',
    'disorder',
  ];

  /**
   * Call AI model
   */
  async callAI(request: AIGatewayRequest | ExtendedAIGatewayRequest): Promise<AIGatewayResponse> {
    const extendedRequest = request as ExtendedAIGatewayRequest;

    // Validate prompt (always validate prompt to prevent injection)
    const promptValidation = this.validatePrompt(request.prompt, request.role);
    if (!promptValidation.valid) {
      return {
        success: false,
        error: `Prompt validation failed: ${promptValidation.reason}`,
        validation_passed: false,
      };
    }

    try {
      let result: AIGatewayResponse;

      const provider = extendedRequest.provider;
      const effectivePreference = provider || request.model_preference;

      const requestToPass = extendedRequest;

      if (effectivePreference === 'gemini') {
        result = await this.generateInsightsWithGemini(requestToPass);
      } else if (effectivePreference === 'perplexity') {
        result = await this.generateInsightsWithPerplexity(requestToPass);
      } else {
        result = await this.generateInsightsWithOpenAI(requestToPass);
      }

      if (!result.success && result.error?.includes('required but not set')) {
        return result;
      }

      // Skip validation if requested (e.g. for raw market data)
      if (extendedRequest.skip_validation) {
        return {
          ...result,
          validation_passed: true,
        };
      }

      const outputValidation = this.validateOutput(result.content || '', request.role);
      if (!outputValidation.valid) {
        return {
          success: false,
          error: `Output validation failed: ${outputValidation.reason}`,
          validation_passed: false,
        };
      }

      const finalContent = outputValidation.sanitizedContent || result.content;
      if (outputValidation.sanitizedContent) {
        logger.info('[AIGateway] Output sanitized', {
          role: request.role,
          reason: outputValidation.reason,
          originalLength: result.content?.length,
          sanitizedLength: outputValidation.sanitizedContent.length
        });
      }

      return {
        ...result,
        content: finalContent,
        validation_passed: true,
      };
    } catch (error) {
      if (error instanceof Error && error.message.includes('required but not set')) {
        return {
          success: false,
          error: error.message,
          validation_passed: false,
        };
      }

      return {
        success: false,
        error: error instanceof Error ? error.message : 'AI call failed',
        validation_passed: false,
      };
    }
  }

  /**
   * Validate prompt
   */
  private validatePrompt(prompt: string, role: AIRole): { valid: boolean; reason?: string } {
    const lowerPrompt = prompt.toLowerCase();
    for (const pattern of this.FORBIDDEN_PATTERNS) {
      if (lowerPrompt.includes(pattern)) {
        const patternIndex = lowerPrompt.indexOf(pattern);
        const beforePattern = lowerPrompt.substring(Math.max(0, patternIndex - 50), patternIndex);

        const isInQuotes = (beforePattern.match(/["'`]/g) || []).length % 2 === 1;
        const isInstructional = /(avoid|no|not|forbidden|do not|never|prohibited|exclude|skip|omit|refrain|prevent|stop|ban|restrict|disallow|unacceptable|inappropriate|wrong|bad|negative|anti|non-?prescriptive|non-?urgent)/i.test(beforePattern);

        if (!isInQuotes && !isInstructional) {
          return { valid: false, reason: `Forbidden pattern detected: ${pattern}` };
        }
      }
    }

    if (role === 'explanation') {
      const explanationKeywords = ['explain', 'explaining', 'explanation', 'describe', 'describing', 'understanding', 'understand', 'help', 'helping', 'guide', 'guiding', 'context', 'pattern', 'means', 'indicates'];
      const hasExplanationKeyword = explanationKeywords.some(keyword => lowerPrompt.includes(keyword));
      if (!hasExplanationKeyword) {
        const hasStructuredRequest = lowerPrompt.includes('json') || lowerPrompt.includes('structured') || lowerPrompt.includes('format') || lowerPrompt.includes('return');
        if (!hasStructuredRequest) {
          return { valid: false, reason: 'Explanation role requires explanation-focused prompt or structured output request' };
        }
      }
    }

    return { valid: true };
  }

  /**
   * Sanitize output by replacing forbidden patterns with acceptable alternatives
   */
  private sanitizeOutput(output: string): string {
    let sanitized = output;

    const replacements: Array<[RegExp, string]> = [
      [/\byou should consider\b/gi, 'you might consider'],
      [/\byou should pursue\b/gi, 'exploring'],
      [/\byou should choose\b/gi, 'choosing'],
      [/\byou should build\b/gi, 'students often benefit from building'],
      [/\byou should develop\b/gi, 'developing'],
      [/\byou should focus\b/gi, 'focusing on'],
      [/\byou should try\b/gi, 'trying'],
      [/\byou should start\b/gi, 'starting'],
      [/\byou should explore\b/gi, 'exploring'],
      [/\byou should\b/gi, 'students often find it helpful to'],
      [/\byou must\b/gi, 'it can be helpful to'],
      [/\byou need to be\b/gi, 'it may be important to be'],
      [/\byou need to have\b/gi, 'it may be important to have'],
      [/\byou need to do\b/gi, 'it may be important to do'],
      [/\byou need to get\b/gi, 'it may be important to get'],
      [/\byou need to make\b/gi, 'it may be important to make'],
      [/\byou need to\b/gi, 'students often find it useful to'],
      [/\byou ought to\b/gi, 'some students benefit from'],
      [/\byou have to\b/gi, 'it may be necessary to'],
      [/\bbest career\b/gi, 'career path'],
      [/\brecommended career\b/gi, 'career option'],
      [/\bperfect fit\b/gi, 'good alignment'],
      [/\bguaranteed success\b/gi, 'potential for growth'],
      [/\bwill succeed\b/gi, 'may lead to positive outcomes'],
      [/\bwill fail\b/gi, 'may face challenges'],
      [/\bpersonality type\b/gi, 'pattern'],
      [/\bdiagnosis\b/gi, 'assessment'],
      [/\bdisorder\b/gi, 'pattern'],
    ];

    for (const [pattern, replacement] of replacements) {
      sanitized = sanitized.replace(pattern, replacement);
    }

    return sanitized;
  }

  /**
   * Validate output
   */
  private validateOutput(output: string, role: AIRole): { valid: boolean; reason?: string; sanitizedContent?: string } {
    if (role === 'narrative') {
      const lowerOutput = output.toLowerCase();
      let hasForbiddenPatterns = false;

      for (const pattern of this.FORBIDDEN_PATTERNS) {
        if (lowerOutput.includes(pattern)) {
          hasForbiddenPatterns = true;
          break;
        }
      }

      const prescriptivePatterns = ['you should', 'you must', 'you need to', 'you ought to'];
      let hasPrescriptiveLanguage = false;
      for (const pattern of prescriptivePatterns) {
        if (lowerOutput.includes(pattern)) {
          hasPrescriptiveLanguage = true;
          break;
        }
      }

      if (hasForbiddenPatterns || hasPrescriptiveLanguage) {
        const sanitized = this.sanitizeOutput(output);
        return {
          valid: true,
          sanitizedContent: sanitized,
          reason: 'Output contained forbidden patterns, content has been sanitized'
        };
      }

      return { valid: true };
    }

    const lowerOutput = output.toLowerCase();
    for (const pattern of this.FORBIDDEN_PATTERNS) {
      if (lowerOutput.includes(pattern)) {
        return { valid: false, reason: `Forbidden pattern in output: ${pattern}` };
      }
    }

    const prescriptivePatterns = ['you should', 'you must', 'you need to', 'you ought to'];
    for (const pattern of prescriptivePatterns) {
      if (lowerOutput.includes(pattern)) {
        return { valid: false, reason: `Prescriptive language detected: ${pattern}` };
      }
    }

    return { valid: true };
  }

  /**
   * Generate insights with OpenAI
   */
  private async generateInsightsWithOpenAI(request: AIGatewayRequest | ExtendedAIGatewayRequest): Promise<AIGatewayResponse> {
    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      throw new Error('OPENAI_API_KEY environment variable is required but not set');
    }

    const extendedRequest = request as ExtendedAIGatewayRequest;
    let model = extendedRequest.model || 'gpt-4o-mini';

    const modelMap: Record<string, string> = {
      'gpt-5-nano': 'gpt-4o-mini',
      'gpt-5-mini': 'gpt-4o-mini',
      'gpt-5.2': 'gpt-4o',
      'gpt-5': 'gpt-4o',
      'o4-mini-deep-research': 'gpt-4o-mini',
    };

    model = modelMap[model] || model;

    logger.debug('[AIGateway] Calling OpenAI', { model, apiKeyPresent: !!apiKey });

    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: model,
          messages: [
            {
              role: 'system',
              content: 'You are an expert explainer. Provide only structured JSON responses. Never use prescriptive language, recommendations, rankings, or predictions. Explain patterns and observations only.',
            },
            {
              role: 'user',
              content: request.prompt,
            },
          ],
          temperature: 0.7,
          max_tokens: 3000,
          response_format: { type: 'json_object' },
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        const errorMessage = `OpenAI API error: ${response.status} ${response.statusText} - ${errorText}`;
        logger.error('[AIGateway] OpenAI API error', new Error(errorMessage));
        return {
          success: false,
          error: errorMessage,
          validation_passed: false,
        };
      }

      const data = await response.json();
      const content = data.choices?.[0]?.message?.content;

      if (!content) {
        logger.error('[AIGateway] OpenAI API returned empty response');
        return {
          success: false,
          error: 'OpenAI API returned empty response',
          validation_passed: false,
        };
      }

      const inputTokens = data.usage?.prompt_tokens || 0;
      const outputTokens = data.usage?.completion_tokens || 0;

      logger.debug('[AIGateway] OpenAI API call successful', { model, contentLength: content.length, inputTokens, outputTokens });
      return {
        success: true,
        content: content,
        model_used: model,
        validation_passed: false,
        token_usage: {
          input_tokens: inputTokens,
          output_tokens: outputTokens,
        },
      };
    } catch (error) {
      if (error instanceof Error && error.message.includes('required but not set')) {
        throw error;
      }

      logger.error('[AIGateway] OpenAI API call failed (network/unknown error)', error instanceof Error ? error : new Error(String(error)));
      return {
        success: false,
        error: error instanceof Error ? error.message : 'OpenAI API call failed',
        validation_passed: false,
      };
    }
  }

  /**
   * Generate insights with Gemini
   * Includes retry logic for 503 (Service Unavailable) errors
   */
  private async generateInsightsWithGemini(request: AIGatewayRequest | ExtendedAIGatewayRequest): Promise<AIGatewayResponse> {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      throw new Error('GEMINI_API_KEY environment variable is required but not set');
    }

    const extendedRequest = request as ExtendedAIGatewayRequest;
    let requestedModel = extendedRequest.model || 'gemini-pro';

    const modelMap: Record<string, string> = {
      'gemini-2.5-flash-lite': 'gemini-2.5-flash-lite',
      'gemini-2.5-flash': 'gemini-2.5-flash',
      'gemini-2.5-pro': 'gemini-2.5-pro',
      'gemini-3-pro-preview': 'gemini-3-pro-preview',
      'gemini-3-flash-preview': 'gemini-3-flash-preview',
      // Migrated from 2.0 to 2.5 (discontinued March 31, 2026)
      'gemini-2.0-flash-lite': 'gemini-2.5-flash-lite',
      'gemini-2.0-flash': 'gemini-2.5-flash',
      'gemini-2.0-flash-001': 'gemini-2.5-flash',
      'gemini-2.0-flash-lite-001': 'gemini-2.5-flash-lite',
      'gemini-2.0-flash-exp': 'gemini-2.5-flash',
      // Legacy 1.5 models mapped to 2.5
      'gemini-1.5-flash': 'gemini-2.5-flash-lite',
      'gemini-1.5-pro': 'gemini-2.5-pro',
      'gemini-pro': 'gemini-2.5-flash-lite',
      'gemini-1.5-flash-001': 'gemini-2.5-flash-lite',
      'gemini-1.5-pro-001': 'gemini-2.5-pro',
    };

    const originalModel = requestedModel;
    let model = modelMap[requestedModel] || requestedModel;

    const maxRetries = 3;
    const baseDelayMs = 1000; // Start with 1 second

    for (let attempt = 0; attempt < maxRetries; attempt++) {
      try {
        let response: Response;
        let errorText = '';

        try {
          response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              contents: [
                {
                  parts: [
                    {
                      text: `You are an expert explainer. Provide only structured JSON responses. Never use prescriptive language, recommendations, rankings, or predictions. Explain patterns and observations only.\n\n${request.prompt}`,
                    },
                  ],
                },
              ],
              generationConfig: {
                temperature: 0.7,
                topK: 40,
                topP: 0.95,
                maxOutputTokens: 4000,
                responseMimeType: 'application/json',
              },
            }),
          });

          if (!response.ok) {
            errorText = await response.text();

            // Handle 429 (Rate Limit) & 503 (Service Unavailable) with retry
            if ((response.status === 429 || response.status === 503 || response.status >= 500) && attempt < maxRetries - 1) {
              const delayMs = baseDelayMs * Math.pow(2, attempt); // Exponential backoff
              logger.warn(`[AIGateway] Gemini API ${response.status} error, retrying in ${delayMs}ms (attempt ${attempt + 1}/${maxRetries})`, {
                model,
                attempt: attempt + 1,
                delayMs,
                error: errorText.substring(0, 100)
              });
              await new Promise(resolve => setTimeout(resolve, delayMs));
              continue; // Retry
            }

            // Handle 404 or responseMimeType errors (try without responseMimeType)
            if (response.status === 404 || errorText.includes('not found') || errorText.includes('responseMimeType')) {
              response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`, {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                  contents: [
                    {
                      parts: [
                        {
                          text: `You are an expert explainer. Return only valid JSON. Never use prescriptive language, recommendations, rankings, or predictions. Explain patterns and observations only.\n\n${request.prompt}`,
                        },
                      ],
                    },
                  ],
                  generationConfig: {
                    temperature: 0.7,
                    topK: 40,
                    topP: 0.95,
                    maxOutputTokens: 4000,
                  },
                }),
              });

              if (!response.ok) {
                errorText = await response.text();
                // If still 429/503 and we have retries left, continue to retry
                if ((response.status === 429 || response.status === 503 || response.status >= 500) && attempt < maxRetries - 1) {
                  const delayMs = baseDelayMs * Math.pow(2, attempt);
                  logger.warn(`[AIGateway] Gemini API ${response.status} error (retry without responseMimeType), retrying in ${delayMs}ms (attempt ${attempt + 1}/${maxRetries})`, {
                    model,
                    attempt: attempt + 1,
                    delayMs,
                    error: errorText.substring(0, 100)
                  });
                  await new Promise(resolve => setTimeout(resolve, delayMs));
                  continue; // Retry
                }
              }
            }
          }
        } catch (fetchError) {
          // Network errors - retry if we have attempts left
          if (attempt < maxRetries - 1) {
            const delayMs = baseDelayMs * Math.pow(2, attempt);
            logger.warn(`[AIGateway] Gemini API fetch error, retrying in ${delayMs}ms (attempt ${attempt + 1}/${maxRetries})`, {
              error: fetchError instanceof Error ? fetchError.message : String(fetchError),
              attempt: attempt + 1,
              delayMs,
            });
            await new Promise(resolve => setTimeout(resolve, delayMs));
            continue; // Retry
          }
          throw new Error(`Gemini API fetch failed: ${fetchError instanceof Error ? fetchError.message : String(fetchError)}`);
        }

        if (!response.ok) {
          if (!errorText) {
            try {
              errorText = await response.text();
            } catch (e) {
              errorText = response.statusText || 'Unknown error';
            }
          }

          // If 503 and we've exhausted retries, throw error to be caught by outer catch
          if (response.status === 503 && attempt === maxRetries - 1) {
            logger.error('[AIGateway] Gemini API 503 error after all retries exhausted', {
              model,
              attempts: maxRetries,
              errorText,
            });
            throw new Error(`Gemini API error: ${response.status} ${response.statusText} - ${errorText}`);
          }

          // For other errors, throw immediately
          if (response.status !== 503) {
            throw new Error(`Gemini API error: ${response.status} ${response.statusText} - ${errorText}`);
          }
        } else {
          // Success - parse and return
          const data = await response.json();
          const content = data.candidates?.[0]?.content?.parts?.[0]?.text;

          if (!content) {
            throw new Error('Gemini API returned empty response');
          }

          const inputTokens = data.usageMetadata?.promptTokenCount || 0;
          const outputTokens = data.usageMetadata?.candidatesTokenCount || 0;

          logger.debug('[AIGateway] Gemini API call successful', {
            originalModel: originalModel,
            actualModel: model,
            contentLength: content.length,
            inputTokens,
            outputTokens,
            attempts: attempt + 1,
          });

          return {
            success: true,
            content: content,
            model_used: model,
            original_model: originalModel,
            validation_passed: false,
            token_usage: {
              input_tokens: inputTokens,
              output_tokens: outputTokens,
            },
          } as AIGatewayResponse;
        }
      } catch (error) {
        // If this is the last attempt, handle the error
        if (attempt === maxRetries - 1) {
          if (error instanceof Error && error.message.includes('required but not set')) {
            throw error;
          }

          // Log error but don't throw - return fallback instead
          logger.error('[AIGateway] Gemini API call failed after all retries', {
            error: error instanceof Error ? error.message : String(error),
            attempts: maxRetries,
            model,
          });

          const extendedRequest = request as ExtendedAIGatewayRequest;
          if (extendedRequest.test_mode) {
            return {
              success: false,
              error: error instanceof Error ? error.message : 'Gemini API call failed',
              validation_passed: false,
            };
          }

          return {
            success: false,
            content: this.generateFallbackContent(request),
            model_used: 'fallback',
            validation_passed: true,
            fallback_used: true,
            error: error instanceof Error ? error.message : 'Gemini API call failed',
            generated_at: new Date().toISOString(),
          };
        }
        // Otherwise, continue to next retry attempt
      }
    }

    // Should never reach here, but return fallback just in case
    logger.error('[AIGateway] Gemini API call failed - unexpected code path');
    return {
      success: false,
      content: this.generateFallbackContent(request),
      model_used: 'fallback',
      validation_passed: true,
      fallback_used: true,
      error: 'Gemini API call failed after retries',
      generated_at: new Date().toISOString(),
    };
  }

  /**
   * Generate insights with Perplexity
   */
  private async generateInsightsWithPerplexity(request: AIGatewayRequest | ExtendedAIGatewayRequest): Promise<AIGatewayResponse> {
    const apiKey = (process.env.PERPLEXITY_API_KEY || '').trim().replace(/^["']|["']$/g, '');

    if (!apiKey) {
      throw new Error('PERPLEXITY_API_KEY environment variable is required but not set');
    }

    const extendedRequest = request as ExtendedAIGatewayRequest;

    const requestedModel = extendedRequest.model || 'sonar-pro';
    const modelMap: Record<string, string> = {
      'sonar-deep-research': 'sonar-deep-research',
      'sonar-pro': 'sonar-pro',
      'sonar': 'sonar',
      'sonar-reasoning-pro': 'sonar-reasoning-pro',
      'pplx-70b-online': 'sonar-deep-research',
      'pplx-7b-online': 'sonar',
    };

    const originalModel = requestedModel;
    let model = modelMap[requestedModel] || requestedModel;

    const maxRetries = 3;
    const baseDelayMs = 1000;

    for (let attempt = 0; attempt < maxRetries; attempt++) {
      try {
        const response = await fetch('https://api.perplexity.ai/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`,
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
          },
          body: JSON.stringify({
            model: model,
            messages: [
              {
                role: 'system',
                content: 'You are an expert explainer. Return only valid JSON. Never use prescriptive language, recommendations, rankings, or predictions. Explain patterns and observations only.',
              },
              {
                role: 'user',
                content: `${request.prompt}\n\nIMPORTANT: You must return ONLY valid JSON. Do not include any explanatory text before or after the JSON. Start your response with { and end with }. Return valid JSON that can be parsed by JSON.parse() without errors.`,
              },
            ],
            temperature: 0.7,
            max_tokens: 3000,
          }),
        });

        if (!response.ok) {
          const errorText = await response.text();

          // Handle Rate Limits (429) & Server Errors (5xx) with retry
          if ((response.status === 429 || response.status >= 500) && attempt < maxRetries - 1) {
            const delayMs = baseDelayMs * Math.pow(2, attempt);
            logger.warn(`[AIGateway] Perplexity API ${response.status} error, retrying in ${delayMs}ms (attempt ${attempt + 1}/${maxRetries})`, {
              model,
              attempt: attempt + 1,
              delayMs,
              error: errorText.substring(0, 100)
            });
            await new Promise(resolve => setTimeout(resolve, delayMs));
            continue;
          }

          throw new Error(`Perplexity API error: ${response.status} ${response.statusText} - ${errorText}`);
        }

        const data = await response.json();
        let content = data.choices?.[0]?.message?.content;

        if (!content) {
          throw new Error('Perplexity API returned empty response');
        }

        if (content.includes('<think>')) {
          content = content.replace(/<think>[\s\S]*?<\/think>/gi, '').trim();
        }

        if (content.includes('```json')) {
          const jsonMatch = content.match(/```json\s*([\s\S]*?)\s*```/);
          if (jsonMatch) {
            content = jsonMatch[1].trim();
          }
        } else if (content.includes('```')) {
          const codeMatch = content.match(/```[\s\S]*?\n([\s\S]*?)\n```/);
          if (codeMatch) {
            content = codeMatch[1].trim();
          }
        }

        if (!content.trim().startsWith('{')) {
          const jsonObjectMatch = content.match(/\{[\s\S]*\}/);
          if (jsonObjectMatch) {
            content = jsonObjectMatch[0];
          }
        }

        const inputTokens = data.usage?.prompt_tokens || 0;
        const outputTokens = data.usage?.completion_tokens || 0;

        logger.debug('[AIGateway] Perplexity API call successful', { originalModel: originalModel, actualModel: model, contentLength: content.length, inputTokens, outputTokens });
        return {
          success: true,
          content: content,
          model_used: model,
          original_model: originalModel,
          validation_passed: false,
          token_usage: {
            input_tokens: inputTokens,
            output_tokens: outputTokens,
          },
        } as AIGatewayResponse;

      } catch (error) {
        // If last attempt, throw or fallback
        if (attempt === maxRetries - 1) {
          if (error instanceof Error && error.message.includes('required but not set')) {
            throw error;
          }

          logger.error('[AIGateway] Perplexity API call failed after retries', error instanceof Error ? error : new Error(String(error)));

          const extendedRequest = request as ExtendedAIGatewayRequest;
          if (extendedRequest.test_mode) {
            return {
              success: false,
              error: error instanceof Error ? error.message : 'Perplexity API call failed',
              validation_passed: false,
            };
          }

          return {
            success: false,
            content: this.generateFallbackContent(request),
            model_used: 'fallback',
            validation_passed: true,
            fallback_used: true,
            error: error instanceof Error ? error.message : 'Perplexity API call failed',
            generated_at: new Date().toISOString(),
          };
        }

        // Otherwise continue loop
        const delayMs = baseDelayMs * Math.pow(2, attempt);
        await new Promise(resolve => setTimeout(resolve, delayMs));
      }
    }

    // Should not reach here
    return {
      success: false,
      content: this.generateFallbackContent(request),
      model_used: 'fallback',
      validation_passed: true,
      fallback_used: true,
      error: 'Perplexity API call failed (loop exhaustion)',
      generated_at: new Date().toISOString(),
    };
  }

  /**
   * Generate fallback content when AI is not available
   */
  private generateFallbackContent(request: AIGatewayRequest): string {
    const promptLower = request.prompt.toLowerCase();

    if (promptLower.includes('overview')) {
      return 'This analysis examined career trajectory patterns. The results show how careers typically unfold over time based on cognitive signal patterns.';
    }

    if (promptLower.includes('phase')) {
      return 'This phase shows patterns in career development over the specified time period. Engagement, stress, learning, and satisfaction levels indicate typical career progression patterns.';
    }

    if (promptLower.includes('environment')) {
      return 'This environment classification is based on engagement sustainability, stress resilience, and cross-phase consistency patterns observed in the analysis.';
    }

    if (promptLower.includes('pattern')) {
      return 'This pattern reflects trends observed across multiple analysis phases. The pattern indicates structural characteristics of career development trajectories.';
    }

    return 'This explanation provides context for the analysis results. The data shows patterns in career development based on cognitive signal analysis.';
  }
}
