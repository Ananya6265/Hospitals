import commonAPI from "./commonAPI";
import SERVER_URL from "./serverUrl";

// Get token properly
const getToken = () => {
  const token = localStorage.getItem("token");

  return token
    ? {
        Authorization: `Bearer ${token}`,
      }
    : {};
};


export const registerAPI = async (reqBody) => {
  return await commonAPI("POST", `${SERVER_URL}/auth/register`, reqBody);
};

export const loginAPI = async (reqBody) => {
  return await commonAPI("POST", `${SERVER_URL}/auth/login`, reqBody);
};


export const addDoctorAPI = async (reqBody) => {
  return await commonAPI(
    "POST",
    `${SERVER_URL}/doctors/add`,
    reqBody,
    true,
    getToken()
  );
};


export const getAllDoctorsAPI = async () => {
  return await commonAPI("GET", `${SERVER_URL}/doctors/all`);
};

export const getDoctorByIdAPI = async (id) => {
  return await commonAPI("GET", `${SERVER_URL}/doctors/${id}`);
};

export const deleteDoctorAPI = async (id) => {
  return await commonAPI(
    "DELETE",
    `${SERVER_URL}/doctors/${id}`,
    "",
    true,
    getToken()
  );
};


export const bookAppointmentAPI = async (reqBody) => {
  return await commonAPI(
    "POST",
    `${SERVER_URL}/appointments/book`,
    reqBody,
    true,               
    getToken()          
  );
};

export const getMyAppointmentsAPI = async () => {
  return await commonAPI(
    "GET",
    `${SERVER_URL}/appointments/my`,
    "",
    true,
    getToken()
  );
};

export const cancelAppointmentAPI = async (id) => {
  return await commonAPI(
    "PUT",
    `${SERVER_URL}/appointments/cancel/${id}`,
    "",
    true,
    getToken()
  );
};
