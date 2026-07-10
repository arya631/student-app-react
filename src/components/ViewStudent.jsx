import React, { useState } from 'react'
import NavBar from './NavBar'

const ViewStudent = () => {
  const [data, changeData] = useState([
    {
      name: "Arya",
      avathar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_472f1I5l_-mvwMmU67-o5FHd6Lmhb4mtsXXrFHB9Uw&s=10",
      admissionNo: "ADM001",
      course: "MCA"
    },
    {
      name: "Meenu",
      avathar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_472f1I5l_-mvwMmU67-o5FHd6Lmhb4mtsXXrFHB9Uw&s=10",
      admissionNo: "ADM002",
      course: "CSE"
    },
    {
      name: "Aparna",
      avathar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_472f1I5l_-mvwMmU67-o5FHd6Lmhb4mtsXXrFHB9Uw&s=10",
      admissionNo: "ADM003",
      course: "BCA"
    },
    {
      name: "Vishnu",
      avathar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS73OboNq8YpolvhWur1kpvkaggtHmHEzhY7RPohICuOA&s=10",
      admissionNo: "ADM004",
      course: "MCA"
    },
    {
      name: "Sreerag",
      avathar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS73OboNq8YpolvhWur1kpvkaggtHmHEzhY7RPohICuOA&s=10",
      admissionNo: "ADM005",
      course: "MTech"
    }
  ])

  return (
    <div>
      <NavBar />

      <div className="container mt-4">
        <div className="row">
          <div className="col-12">

            <table className="table table-bordered table-striped table-hover">
              <thead className="table-dark">
                <tr>
                  <th>Photo</th>
                  <th>Name</th>
                  <th>Admission No</th>
                  <th>Course</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {data.map((value, index) => {
                  return (
                  <tr key={index}>
                    <td>
                      <img
                        src={value.avathar}
                        alt={value.name}
                        width="50"
                        height="50"
                      />
                    </td>
                    <td>{value.name}</td>
                    <td>{value.admissionNo}</td>
                    <td>{value.course}</td>
                    <td>
                      <button className="btn btn-primary">
                        View Details
                      </button>
                    </td>
                  </tr>
                )
              })}
              </tbody>
            </table>

          </div>
        </div>
      </div>
    </div>
  )
}

export default ViewStudent