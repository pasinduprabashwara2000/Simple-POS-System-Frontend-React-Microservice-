import React, { useEffect, useState } from "react";
import type { Customer as CustomerType } from "../types/Customer";
import {saveCustomer, updateCustomer, deleteCustomer, getCustomers} from "../services/CustomerService";

function CustomerManagement() {
    const [customers, setCustomers] = useState<CustomerType[]>([]);
    const [customer, setCustomer] = useState<CustomerType>({fullName : "", email : "", phoneNumber : "", address : ""});
    const [editId, setEditId] = useState< number | null >(null);
    const [loading, setLoading] = useState(false);

    useEffect(()=> {
        loadCustomers();
    });

    //LOAD CUSTOMERS
    const loadCustomers = async () => {
        try {
            setLoading(true);
            const response = await getCustomers();
            setCustomers(response.data);
        } catch (error) {
          console.log(error)
        } finally {
            setLoading(false);
        }
    }


    //SAVE AND UPDATE
    const handleSubmit = async(e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        try {
            if (editId != null) {
                await updateCustomer(editId, customer);
                loadCustomers();
                clearForm();
            } else {
                await saveCustomer(customer);
                loadCustomers();
                clearForm();
            }
        } catch (error) {
            console.log(error);
            alert("Failed to Save or Update Customer");
        }

    }

    const handleEdit = (c: CustomerType) => {
        setCustomer({fullName : c.fullName, email : c.email, phoneNumber : c.phoneNumber, address : c.address});
        setEditId(c.customerId!);
    }


    //DELETE
    const handleDelete = async (id : number) => {
        if (!window.confirm("Delete This Customer ? "))
            return;

        try {
            await deleteCustomer(id);
            loadCustomers();
            clearForm();
        } catch (error) {
            console.log(error);
            alert("Failed to Delete Customer")
        }
    }

    const handleCancel = () => {
        clearForm();
    }

    const clearForm = () => {
        setCustomer({fullName : "", email : "", phoneNumber : "", address : ""});
        setEditId(null);
    }

    const handleChange = (e : React.ChangeEvent<HTMLInputElement>) => {
         setCustomer({...customer, [e.target.name]: e.target.value});
    };

    return (
        <div>
            <h3>Customer Management</h3>
            
            <div>
                <h3>{editId !== null ? "Update Customer" : "Add Customer"}</h3>

                <form onSubmit={handleSubmit} >
                    <label>Full Name : </label>
                    <input name="fullName" placeholder="Enter Full Name" value={customer.fullName} onChange={handleChange} required />

                    <label>Email : </label>
                    <input name="email" placeholder="Enter Email Adress" value={customer.email} onChange={handleChange} required />

                    <label>Phone Number : </label>
                    <input name="phoneNumber" placeholder="Enter Phone Number" value={customer.phoneNumber} onChange={handleChange} required />

                    <label>Address : </label>
                    <input name="address" placeholder="Enter Address" value={customer.address} onChange={handleChange} required />

                    <button type="submit">{editId !== null ? "Update" : "Save Customer"}</button>
                    
                    {editId !== null && (<button type="button" className="secondary-btn" onClick={handleCancel}>Cancle</button> )}

                </form>
            </div>

            <div>
                <h3>Customer List</h3>
                {loading ? <p>Loading...</p> : (
                    <div>
                        <table>
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Full Name</th>
                                    <th>Email</th>
                                    <th>Phone Number</th>
                                    <th>Adress</th>
                                    <th>Action</th>
                                </tr>
                            </thead>

                            <tbody>
                                {customers.map(c => (
                                    <tr key={c.customerId} >
                                        <td>{c.fullName}</td>
                                        <td>{c.email}</td>
                                        <td>{c.phoneNumber}</td>
                                        <td>{c.address}</td>
                                        <td>
                                            <button onClick={()=> handleEdit(c)}>Edit</button>
                                            <button onClick={()=> handleDelete(c.customerId!)}>Delete</button>
                                        </td>
                                       </tr> 
                                ))}

                                {customers.length === 0 && (
                                    <tr>
                                        <td colSpan={5}>No Customers Found.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}

            </div>

        </div>
    );

}

export default CustomerManagement