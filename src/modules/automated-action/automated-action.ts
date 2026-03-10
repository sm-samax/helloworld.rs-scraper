export interface AutomatedAction {
  execute(parameters: any): Promise<any>;
}
