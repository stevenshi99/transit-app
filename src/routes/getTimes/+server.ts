import { API_KEY } from "$env/static/private";

export async function GET({ url }) {
    const agency = url.searchParams.get("agency") ?? "SF";
    const stopCode = url.searchParams.get("stopCode") ?? "15727";

    const apiUrl = `http://api.511.org/transit/StopMonitoring?api_key=${API_KEY}&agency=${agency}&stopCode=${stopCode}`;

    const res = await fetch(apiUrl);

    const data = await res.json();
    return Response.json(data);
}