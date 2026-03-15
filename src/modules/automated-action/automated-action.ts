import { ActionResult } from './action-result/action-result';

export interface AutomatedAction {
  execute(parameters: any): Promise<ActionResult>;
}
