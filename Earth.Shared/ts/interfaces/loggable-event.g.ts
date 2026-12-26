export enum LoggableEventType {
    FetchError,
    ResponseNotOk,
    ResponseParseFailure,
    BroadcastHubConnectionError,
    BroadcastHubConfirmReceiptError,
    BroadcastHubSendHeartbeatError,
    BroadcastHubInitializeObservablesError,
    BroadcastHubObservableUpdateError,
    BroadcastHubMessageError,
    Other
}

export interface LoggableEvent {
    eventType: LoggableEventType;
    status: number;
    error?: unknown;
    sourcePath: string;
    message: string;
}
