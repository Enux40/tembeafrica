import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("explore", "routes/explore.tsx"),
  route("destination/:id", "routes/destination.$id.tsx"),
  route("itinerary", "routes/itinerary.tsx"),
  route("about", "routes/about.tsx"),
] satisfies RouteConfig;
