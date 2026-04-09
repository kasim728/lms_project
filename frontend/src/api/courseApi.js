import API from "./axios";

export const getCourses = () => API.get("/courses");