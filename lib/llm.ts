import axios from 'axios';
import type { LLMConfig, LLMRequest, LLMResponse } from '@/types/llm';

/**
 * LLM API Client
 * Provides methods to interact with various LLM providers
 */

export class LLMClient {
  private config: LLMConfig;

  constructor(config: LLMConfig) {
    this.config = config;
  }

  async chat(request: LLMRequest): Promise<LLMResponse> {
    switch (this.config.provider) {
      case 'openai':
        return this.chatOpenAI(request);
      case 'anthropic':
        return this.chatAnthropic(request);
      case 'custom':
        return this.chatCustom(request);
      default:
        throw new Error(`Unsupported provider: ${this.config.provider}`);
    }
  }

  private async chatOpenAI(request: LLMRequest): Promise<LLMResponse> {
    const response = await axios.post(
      this.config.baseUrl || 'https://api.openai.com/v1/chat/completions',
      {
        model: this.config.model,
        messages: request.messages,
        temperature: request.temperature || 0.7,
        max_tokens: request.maxTokens || 1000,
        stream: false,
      },
      {
        headers: {
          Authorization: `Bearer ${this.config.apiKey}`,
          'Content-Type': 'application/json',
        },
      }
    );

    return {
      content: response.data.choices[0].message.content,
      finishReason: response.data.choices[0].finish_reason,
      usage: {
        promptTokens: response.data.usage.prompt_tokens,
        completionTokens: response.data.usage.completion_tokens,
        totalTokens: response.data.usage.total_tokens,
      },
    };
  }

  private async chatAnthropic(request: LLMRequest): Promise<LLMResponse> {
    const response = await axios.post(
      this.config.baseUrl || 'https://api.anthropic.com/v1/messages',
      {
        model: this.config.model,
        messages: request.messages,
        max_tokens: request.maxTokens || 1000,
      },
      {
        headers: {
          'x-api-key': this.config.apiKey,
          'anthropic-version': '2023-06-01',
          'Content-Type': 'application/json',
        },
      }
    );

    return {
      content: response.data.content[0].text,
      finishReason: response.data.stop_reason,
      usage: {
        promptTokens: response.data.usage.input_tokens,
        completionTokens: response.data.usage.output_tokens,
        totalTokens: response.data.usage.input_tokens + response.data.usage.output_tokens,
      },
    };
  }

  private async chatCustom(request: LLMRequest): Promise<LLMResponse> {
    if (!this.config.baseUrl) {
      throw new Error('Custom provider requires baseUrl');
    }

    const response = await axios.post(
      this.config.baseUrl,
      {
        model: this.config.model,
        messages: request.messages,
        temperature: request.temperature,
        maxTokens: request.maxTokens,
      },
      {
        headers: {
          Authorization: `Bearer ${this.config.apiKey}`,
          'Content-Type': 'application/json',
        },
      }
    );

    return {
      content: response.data.content || response.data.message,
      finishReason: response.data.finishReason,
      usage: response.data.usage,
    };
  }
}
