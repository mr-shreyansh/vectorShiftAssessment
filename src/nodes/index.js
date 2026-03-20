import { InputNode } from './inputNode';
import { LLMNode } from './llmNode';
import { OutputNode } from './outputNode';
import { TextNode } from './textNode';
import { GithubNode } from './githubNode';
import { GitlabNode } from './gitlabNode';
import { GmailNode } from './gmailNode';
import { ConditionNode } from './conditionNode';
import { AIRouteNode } from './aiRouteNode';

export const nodeTypes = {
  customInput: InputNode,
  llm: LLMNode,
  customOutput: OutputNode,
  text: TextNode,
  github: GithubNode,
  gitlab: GitlabNode,
  gmail: GmailNode,
  condition: ConditionNode,
  aiRoute: AIRouteNode,
};

export const nodeItems = [
  { type: 'customInput', label: 'Input' },
  { type: 'llm', label: 'LLM' },
  { type: 'customOutput', label: 'Output' },
  { type: 'text', label: 'Text' },
  { type: 'github', label: 'GitHub' },
  { type: 'gitlab', label: 'GitLab' },
  { type: 'gmail', label: 'Gmail' },
  { type: 'condition', label: 'Condition' },
  { type: 'aiRoute', label: 'AI Route' },
];
