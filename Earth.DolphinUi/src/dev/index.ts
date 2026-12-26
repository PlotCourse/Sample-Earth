import "./inspect/index.g";
import "../index";
import { DevDashboard } from "./dev-dashboard";

const body = document.getElementsByTagName("body")[0];
body.appendChild(new DevDashboard());
