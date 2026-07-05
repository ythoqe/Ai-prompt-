/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Placeholder {
  key: string; // e.g. "[Your Problem]"
  labelBangla: string;
  labelEnglish: string;
  placeholderText: string;
  defaultValue: string;
}

export interface PromptItem {
  id: number;
  title: string;
  shortTitleBangla: string;
  shortTitleEnglish: string;
  description: string;
  category: string;
  englishPrompt: string;
  placeholders: Placeholder[];
  quickTipsBangla: string[];
}

export interface CategoryInfo {
  id: string;
  titleBangla: string;
  titleEnglish: string;
  descriptionBangla: string;
  descriptionEnglish?: string;
  iconName: string;
}
