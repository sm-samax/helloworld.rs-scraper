import { ActionResultStatus } from '../enums/action-result-status';

export class ActionResult {
  actionResultStatus: ActionResultStatus;
  data: any;

  constructor(actionResultStatus: ActionResultStatus, data: any = null) {
    this.actionResultStatus = actionResultStatus;
    this.data = data;
  }
}
