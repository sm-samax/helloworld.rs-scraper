import { ActionResult } from './action-result/action-result';
import { AutomatedAction } from './automated-action';
import { ActionResultStatus } from './enums/action-result-status';

export abstract class AbstractAutomatedAction implements AutomatedAction {
  async execute(parameters: any = null): Promise<ActionResult> {
    try {
      return this.executeImpl(parameters);
    } catch (error) {
      return this.handleError(error);
    }
  }

  protected abstract executeImpl(parameters: any): Promise<ActionResult>;

  protected async handleError(error: any): Promise<ActionResult> {
    if (error.message) {
      console.log(error.message);
    } else {
      console.log(error);
    }

    return new ActionResult(ActionResultStatus.ActionFinishedWithError);
  }
}
