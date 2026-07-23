import { BaseMessage } from "langchain";

export interface LLMProvider {
  generate(messages: BaseMessage[]): Promise<string>;
}
