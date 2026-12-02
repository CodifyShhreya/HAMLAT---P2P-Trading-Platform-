import {networks} from "@/lib/demo-data";/** Static registry, not a live RPC health check. */export const networkService={async getNetworks(){return Promise.resolve(networks)}};
