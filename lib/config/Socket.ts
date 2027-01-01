import {io} from "socket.io-client"
import { AppConfig } from "./AppConfig";

const socket = io(AppConfig.socketUrl)
export default socket