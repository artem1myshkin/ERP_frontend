import axios from "axios";
import {SelectionServiceStationType} from "../SelectionServiceStationData.ts";


export async function getServiceStationData() {
    const serviceStationData = await axios.get<SelectionServiceStationType[] | []>(`https://663b9e96fee6744a6ea25401.mockapi.io/MySTO`);
    return serviceStationData.data;
}