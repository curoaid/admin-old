
import React, { useEffect, useState } from 'react';
import api from 'src/utils/api';
import { downloadExcel } from 'react-export-table-to-excel';

const Index = () => {

    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [exportLoading, setExportLoading] = useState(false);

    // Get enquiries for displaying in table
    useEffect(() => {

        const getEnquiryList = async () => {
            try {
                const response = await api.get("/getEnquiryList");

                console.log("getEnquiryList:", response.data);

                setData(response.data);

            } catch (error) {
                console.error("Error fetching enquiries:", error);
            } finally {
                setLoading(false);
            }
        };

        getEnquiryList();

    }, []);


    // Export ALL enquiries from MongoDB
    // const exportToExcel = async () => {

    //     try {
    //         setExportLoading(true);

    //         // Fetch all records directly from backend
    //         const response = await api.get("/exportAllEnquiries");

    //         console.log("Export API response:", response);

    //         // Backend directly returns an array
    //         const allData = response.data

    //         if (!Array.isArray(allData) || allData.length === 0) {
    //             alert("No enquiries available to export");
    //             return;
    //         }

    //         // Create temporary Excel table
    //         const table = document.createElement("table");

    //         // Excel column headers
    //         const headers = [
    //             "No",
    //             "MongoDB ID",
    //             "Date & Time",
    //             "Name",
    //             "Email",
    //             "Mobile",
    //             "Location",
    //             "Enquiry Type",
    //             "Message",
    //             "Source"
    //         ];

    //         const thead = table.createTHead();
    //         const headerRow = thead.insertRow();

    //         headers.forEach(header => {
    //             const th = document.createElement("th");
    //             th.textContent = header;
    //             headerRow.appendChild(th);
    //         });

    //         const tbody = table.createTBody();

    //         // Insert all MongoDB records
    //         allData.forEach((item, index) => {

    //             const row = tbody.insertRow();

    //             let formattedDate = "—";

    //             if (item.createdAt) {
    //                 const parsedDate = new Date(item.createdAt);

    //                 if (!isNaN(parsedDate.getTime())) {
    //                     formattedDate = parsedDate.toLocaleString(
    //                         "en-GB",
    //                         {
    //                             day: "2-digit",
    //                             month: "2-digit",
    //                             year: "numeric",
    //                             hour: "2-digit",
    //                             minute: "2-digit",
    //                             hour12: true
    //                         }
    //                     );
    //                 }
    //             }

    //             const values = [
    //                 index + 1,
    //                 item._id || "—",
    //                 formattedDate,
    //                 item.name || "—",
    //                 item.email || "—",
    //                 item.mobile || "—",
    //                 item.location || "—",
    //                 item.enquiryType || "—",
    //                 item.message || "—",
    //                 item.source || "—"
    //             ];

    //             values.forEach(value => {
    //                 const cell = row.insertCell();
    //                 cell.textContent = String(value);
    //             });

    //         });

    //         // Download Excel file
    //         downloadExcel({
    //             fileName: "All_Enquiries",
    //             sheet: "Enquiries",
    //             table: table
    //         });

    //         console.log(
    //             "Successfully exported enquiries:",
    //             allData.length
    //         );

    //         alert(`Successfully exported ${allData.length} enquiries!`);

    //     } catch (error) {

    //         console.error("Excel export error:", error);

    //         alert("Failed to export enquiry details");

    //     } finally {
    //         setExportLoading(false);
    //     }
    // };
    const exportToExcel = async () => {
        try {
            setExportLoading(true);

            const response = await api.get("/exportAllEnquiries");



            // Your API returns { message, data: [] }
            const allData = response.data

            console.log("Export API response:", allData);
            if (!Array.isArray(allData) || allData.length === 0) {
                alert("No enquiries available to export");
                return;
            }

            const header = [
                "No",
                "Date & Time",
                "Name",
                "Email",
                "Mobile",
                "Location",
                "Enquiry Type",
                "Message",
                "Source"
            ];

            const body = allData.map((item, index) => {

                let formattedDate = "—";

                if (item.createdAt) {
                    const parsedDate = new Date(item.createdAt);

                    if (!isNaN(parsedDate.getTime())) {
                        formattedDate = parsedDate.toLocaleString("en-GB", {
                            day: "2-digit",
                            month: "2-digit",
                            year: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                            hour12: true
                        });
                    }
                }

                return [
                    index + 1,       
                    formattedDate,
                    item.name ?? "—",
                    item.email ?? "—",
                    item.mobile ?? "—",
                    item.location ?? "—",
                    item.enquiryType ?? "—",
                    item.message ?? "—",
                    item.source ?? "—"
                ];
            });

            // Export using tablePayload
            downloadExcel({
                fileName: "All_Enquiries",
                sheet: "Enquiries",
                tablePayload: {
                    header: header,
                    body: body
                }
            });

            alert(`Successfully exported ${allData.length} enquiries!`);

        } catch (error) {
            console.error("Excel export error:", error);
            console.error("API error:", error.response?.data);

            alert("Failed to export enquiry details");
        } finally {
            setExportLoading(false);
        }
    };

    return (
        <>
            {/* Header */}
            <div className="bdc-container-content d-flex justify-content-between align-items-center flex-wrap gap-3 mb-3">

                <h1 className="fw-bold mb-0">
                    Enquiry Management
                </h1>

                {/* Export Excel Button */}
                <button
                    className="btn btn-success"
                    onClick={exportToExcel}
                    disabled={exportLoading}
                >

                    <i className="bi bi-file-earmark-excel me-2"></i>

                    {exportLoading
                        ? "Exporting..."
                        : "Export All Enquiries"}

                </button>

            </div>


            {/* Enquiry Table */}
            <div className="bdc-card shadow-sm p-3">

                <div className="table-responsive">

                    <table
                        id="enquiry-table"
                        className="table table-hover table-bordered align-middle text-center"
                    >

                        <thead className="table-dark">

                            <tr>
                                <th>No</th>
                                <th>Date & Time</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Mobile</th>
                                <th>Location</th>
                                <th>Enquiry Type</th>
                                <th>Message</th>
                                <th>Source</th>
                            </tr>

                        </thead>

                        <tbody>

                            {loading ? (

                                <tr>
                                    <td colSpan="9" className="text-center py-4">
                                        Loading enquiries...
                                    </td>
                                </tr>

                            ) : data && data.length > 0 ? (

                                data.map((item, index) => {

                                    let formattedDate = "—";

                                    if (item.createdAt) {

                                        const parsedDate = new Date(item.createdAt);

                                        if (!isNaN(parsedDate.getTime())) {

                                            formattedDate = parsedDate.toLocaleString(
                                                "en-GB",
                                                {
                                                    day: "2-digit",
                                                    month: "2-digit",
                                                    year: "numeric",
                                                    hour: "2-digit",
                                                    minute: "2-digit",
                                                    hour12: true
                                                }
                                            );

                                        }
                                    }

                                    return (
                                        <tr key={item._id || index}>

                                            <td>{index + 1}</td>
                                            <td>{formattedDate}</td>
                                            <td>{item.name || "—"}</td>
                                            <td>{item.email || "—"}</td>
                                            <td>{item.mobile || "—"}</td>
                                            <td>{item.location || "—"}</td>
                                            <td>{item.enquiryType || "—"}</td>
                                            <td>{item.message || "—"}</td>
                                            <td>{item.source || "—"}</td>

                                        </tr>
                                    );

                                })

                            ) : (

                                <tr>
                                    <td
                                        colSpan="9"
                                        className="text-center text-muted py-4"
                                    >
                                        No enquiries found.
                                    </td>
                                </tr>

                            )}

                        </tbody>

                    </table>

                </div>

            </div>

        </>
    );

};

export default Index;
