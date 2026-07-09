import React from 'react'
import NavBar from './NavBar'

const AddStudent = () => {
  return (
    <div>
      <h1>
        <center>Application Form</center>
      </h1>

      <div className="container">
        <NavBar />

        <div className="row">
          <div className="col">
            <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
              <div className="row g-3">

                <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
                  <label className="form-label">Admission Number</label>
                  <input type="text" className="form-control" />
                </div>

                <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
                  <label className="form-label">Full Name</label>
                  <input type="text" className="form-control" />
                </div>

                <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                  <label className="form-label">Date of Birth</label>
                  <input type="date" className="form-control" />
                </div>

                <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
                  <label className="form-label">Gender</label>
                  <select className="form-select">
                    <option>Select</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
                  <label className="form-label">Class/Grade</label>
                  <input type="text" className="form-control" />
                </div>

                <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                  <label className="form-label">Section</label>
                  <input type="text" className="form-control" />
                </div>

                <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                  <label className="form-label">Address</label>
                  <textarea className="form-control" rows="3"></textarea>
                </div>

                <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                  <label className="form-label">Parent/Guardian Name</label>
                  <input type="text" className="form-control" />
                </div>

                <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                  <label className="form-label">Contact Number</label>
                  <input type="tel" className="form-control" />
                </div>

                <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                  <label className="form-label">Email Address</label>
                  <input type="email" className="form-control" />
                </div>

                <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                  <label className="form-label">Profile Photo URL</label>
                  <input type="text" className="form-control" />
                </div>

                <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                  <button className="btn btn-success">
                    Submit
                  </button>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AddStudent
