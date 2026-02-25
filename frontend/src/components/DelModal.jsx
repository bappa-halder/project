import axios from "axios";
import React from "react";
import { useDispatch } from "react-redux";
import { deleteProperty, fetchAllProperties } from "../features/propertySlice";
import toast from "react-hot-toast";

const DelModal = ({ propertyId, setDelModal, currentPage, setPage, currentLength }) => {
    const dispatch = useDispatch()
    const handleConfirm = async () => {
        try {
            await dispatch(deleteProperty(propertyId)).unwrap()
            if (currentLength === 1 && currentPage > 1) {
                setPage(currentPage - 1);
            } else {
                dispatch(fetchAllProperties(currentPage));
            }
            toast.success("Property deleted successfully");
            setDelModal(false)
        } catch (error) {
            toast.error(error || "Property delete failed")
        }
    }
    const handleCancel = () => {
        setDelModal(false)
    }
    return (
        <>
            <div className="fixed w-full h-full top-0 left-0 bg-[#000000bf] flex justify-center items-center">
                <div className="flex gap-3 p-6 rounded bg-white">
                    <button onClick={handleConfirm} className="border py-2 px-5 rounded text-sm">Confirm</button>
                    <button onClick={handleCancel} className="border py-2 px-5 rounded text-sm">Cancel</button>
                </div>
            </div>
        </>
    )
}

export default DelModal