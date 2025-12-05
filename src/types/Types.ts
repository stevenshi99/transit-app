export interface StopMonitoring {
    ServiceDelivery: ServiceDelivery;
}

export interface ServiceDelivery {
    StopMonitoringDelivery: StopMonitoringDelivery;
    [key: string]: any;
}

export interface StopMonitoringDelivery {
    MonitoredStopVisit: Ride[];
}

export interface Ride {
    MonitoredVehicleJourney: MonitoredVehicleJourney;
    [key: string]: any;
} 

export interface MonitoredVehicleJourney {
    LineRef: string;
    MonitoredCall: MonitoredCall;

    [key: string]: any;

}

export interface MonitoredCall {
    ExpectedArrivalTime: string;
    [key: string]: any;
}

