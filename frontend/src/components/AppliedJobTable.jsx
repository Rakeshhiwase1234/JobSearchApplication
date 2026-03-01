import React from "react";
import { useSelector } from "react-redux";

const AppliedJobTable = () => {
  const { allAppliedJobs } = useSelector((store) => store.job);
  console.log(allAppliedJobs);
  return (
    <div>
      <table className="table">
        <thead>
          <tr>
            <th scope="col">Date</th>
            <th scope="col">Job Role</th>
            <th scope="col">Company</th>
            <th scope="col">Status</th>
          </tr>
        </thead>
        <tbody>
          {allAppliedJobs.length <= 0 ? (
            <span>You haven't applied any job yet</span>
          ) : (
            allAppliedJobs.map((item, index) => {
              return (
                <tr key={index}>
                  <td>{item.createdAt.split("T")[0]}</td>
                  <td>{item?.job?.title}</td>
                  <td>{item?.job?.company?.companyName}</td>
                  {/* <td>
                    <span className="inline-block border border-blue-600 text-blue-600 text-sm font-semibold px-4 py-1 rounded-md m-1">
                      {item?.status}
                    </span>
                  </td> */}
                  <td>
                    <span
                      className={`inline-block text-sm font-semibold px-4 py-1 rounded-md m-1
      ${
        item?.status?.toLowerCase() === "accepted"
          ? "text-blue-600 border border-blue-600"
          : item?.status?.toLowerCase() === "rejected"
          ? "text-red-600 border border-red-600"
          : "text-gray-600 border border-gray-400"
      }
    `}
                    >
                      {item?.status?.toLowerCase() === "accepted"
                        ? "Accepted"
                        : item?.status?.toLowerCase() === "rejected"
                        ? "Rejected"
                        : "Pending"}
                    </span>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
};

export default AppliedJobTable;
