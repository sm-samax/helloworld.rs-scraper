export enum AutomatedActionResult {
  ActionFinishedSuccessfully = 0, // the action was done
  ActionFinishedWithoutEffect = 1, // the action can't be done
  ActionFinishedWithError = 2, // the action was interrupted by an error
}
