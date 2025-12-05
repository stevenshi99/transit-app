<script lang="ts">
    // todo: main function should make 3 api calls, 1 for n line, 1 for blue line, 1 for green line
    // then store the results into different objects, maybe all child objects of a single object for all three lines
    import type { Ride } from "../types/Types.ts";
    import temp from "../temp-data.json";
    import FetchRouteButtonDisplay from "./FetchRouteButtonDisplay.svelte";

    import { writable } from "svelte/store";

    let mapOfTimeDifferences = $state(writable(new Map()));

    let times = $state();

    let clicked: boolean = $state(false);

    const MUNI_STOP="15727";
    const BART_STOP="901402";
    const MUNI_AGENCY="SF";
    const BART_AGENCY="BA";

    async function getStopTimes() {
        await getSingleStopTime("N");
        await getSingleStopTime("BL");
        await getSingleStopTime("GR");
        clicked = true;
    }

    async function getSingleStopTime(line: string) {
        let firstThreeTimeDifferences: number[] = [];

        let agency;
        let stopCode;

        if (line === "N") {
            agency = MUNI_AGENCY;
            stopCode = MUNI_STOP;
        } else {
            agency = BART_AGENCY;
            stopCode = BART_STOP;
        }


        const res = await fetch(`/getTimes?agency=${agency}&stopCode=${stopCode}`);
        // const data = await res.json();

        const data = temp;


        const monitoredStopVisit =
            data.ServiceDelivery.StopMonitoringDelivery.MonitoredStopVisit;
        times = JSON.stringify(monitoredStopVisit);

        const filteredTimes: Ride[] = monitoredStopVisit.filter(
            (ride: Ride) => {
                return ride.MonitoredVehicleJourney.LineRef === line;
            }
        );
        const firstThreeRides: Ride[] = filteredTimes.slice(0, 3);
        const firstThreeTimes: string[] = [];
        firstThreeRides.forEach((ride: Ride) => {
            firstThreeTimes.push(
                ride.MonitoredVehicleJourney.MonitoredCall.ExpectedArrivalTime
            );
        });
        const currentActualTime = new Date();
        // const currentTime = currentActualTime.toISOString();

        const currentTime = "2025-12-02T04:09:37Z";

        firstThreeTimes.forEach((time) => {
            const date = new Date(time);
            const currentTimeDate = new Date(currentTime);
            const differenceInMs = Math.abs(
                currentTimeDate.getTime() - date.getTime()
            );
            const differenceInMinutes = Math.trunc(
                differenceInMs / (1000 * 60)
            );
            firstThreeTimeDifferences.push(differenceInMinutes);
        });
        $mapOfTimeDifferences.set(line, firstThreeTimeDifferences);

    }

</script>

{#if clicked}
    <FetchRouteButtonDisplay firstThreeTimeDifferences={$mapOfTimeDifferences.get("N")} line="N"/>
    <FetchRouteButtonDisplay firstThreeTimeDifferences={$mapOfTimeDifferences.get("BL")} line="BL"/>
    <FetchRouteButtonDisplay firstThreeTimeDifferences={$mapOfTimeDifferences.get("GR")} line="GR"/>
{/if}
<button onclick={getStopTimes}> fetch times </button>
