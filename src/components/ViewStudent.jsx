import React from 'react'
import NavBar from './NavBar'

function ViewStudent() {
  return (
    <div>
      <NavBar />

      <div className="container">
        <div className="row">
          <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
            <div className="row">
              <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">

                <table className="table table-bordered table-striped table-hover">
                  <thead className="table-dark">
                    <tr>
                      <th>Photo</th>
                      <th>Name</th>
                      <th>Admission No</th>
                      <th>Class/Grade</th>
                      <th>Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    <tr>
                      <td><img src="https://via.placeholder.com/50" alt="Student" /></td>
                      <td>Arya</td>
                      <td>ADM001</td>
                      <td>MCA</td>
                      <td><button className="btn btn-primary">View Details</button></td>
                    </tr>

                    <tr>
                      <td><img src="https://via.placeholder.com/50" alt="Student" /></td>
                      <td>Rahul</td>
                      <td>ADM002</td>
                      <td>MCA</td>
                      <td><button className="btn btn-primary">View Details</button></td>
                    </tr>

                    <tr>
                      <td><img src="https://via.placeholder.com/50" alt="Student" /></td>
                      <td>Anjali</td>
                      <td>ADM003</td>
                      <td>MCA</td>
                      <td><button className="btn btn-primary">View Details</button></td>
                    </tr>

                    <tr>
                      <td><img src="https://via.placeholder.com/50" alt="Student" /></td>
                      <td>Vishnu</td>
                      <td>ADM004</td>
                      <td>MCA</td>
                      <td><button className="btn btn-primary">View Details</button></td>
                    </tr>

                    <tr>
                      <td><img src="https://via.placeholder.com/50" alt="Student" /></td>
                      <td>Meera</td>
                      <td>ADM005</td>
                      <td>MCA</td>
                      <td><button className="btn btn-primary">View Details</button></td>
                    </tr>

                    <tr>
                      <td><img src="https://via.placeholder.com/50" alt="Student" /></td>
                      <td>Arun</td>
                      <td>ADM006</td>
                      <td>MCA</td>
                      <td><button className="btn btn-primary">View Details</button></td>
                    </tr>

                    <tr>
                      <td><img src="https://via.placeholder.com/50" alt="Student" /></td>
                      <td>Neha</td>
                      <td>ADM007</td>
                      <td>MCA</td>
                      <td><button className="btn btn-primary">View Details</button></td>
                    </tr>

                    <tr>
                      <td><img src="https://via.placeholder.com/50" alt="Student" /></td>
                      <td>Kiran</td>
                      <td>ADM008</td>
                      <td>MCA</td>
                      <td><button className="btn btn-primary">View Details</button></td>
                    </tr>

                    <tr>
                      <td><img src="https://via.placeholder.com/50" alt="Student" /></td>
                      <td>Sneha</td>
                      <td>ADM009</td>
                      <td>MCA</td>
                      <td><button className="btn btn-primary">View Details</button></td>
                    </tr>

                    <tr>
                      <td><img src="https://via.placeholder.com/50" alt="Student" /></td>
                      <td>Akash</td>
                      <td>ADM010</td>
                      <td>MCA</td>
                      <td><button className="btn btn-primary">View Details</button></td>
                    </tr>
                  </tbody>
                </table>

              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ViewStudent
