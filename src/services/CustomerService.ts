import axios from "axios";
import type { Customer } from "../types/Customer";

const API_URL = "https://localhost:8082/api/customers";

export const saveCustomer = (data: Customer) => axios.post(API_URL, data);
export const updateCustomer = (id : number, data : Customer) => axios.put(`${API_URL}/${id}`, data);
export const deleteCustomer = (id : number) => axios.delete(`${API_URL}/${id}`);
export const getCustomers = () => axios.get<Customer[]>(API_URL);

