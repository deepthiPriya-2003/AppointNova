import {Component} from "react" 
import {Link} from "react-router-dom" 
import "./index.css" 



class Home extends Component{ 
  state={
        doctors:[],
        updatedDoctorsData:[],
        searchInput:""
        
      }
  

    getDoctorsData=async()=>{
      let data = await fetch("/doctors.json") 
      let response = await data.json() 
      let detailsData = await response 
      console.log(detailsData)
      this.setState({doctors:detailsData, updatedDoctorsData:detailsData})
      

    } 
    componentDidMount(){
      this.getDoctorsData()

    }
    

    onChangeInput=(event)=>{ 
        const {doctors} = this.state     
        const value = (event.target.value).toLowerCase() 
        const updatedData = doctors.filter(EachDocName => (EachDocName.name.toLowerCase().includes(value) || EachDocName.speciality.toLowerCase().includes(value)))  
         console.log(updatedData) 
          console.log(value)
        this.setState({searchInput:value, updatedDoctorsData:updatedData}) 
        

    } 
    render(){ 
      const {updatedDoctorsData, searchInput}=this.state 
      const inputValue = searchInput
      
       return(
            <div className="bg-container">
              <nav className="nav-container">
                <h1 className="heading fw-bolder">AppointNova</h1> 
                <div className="search-input-container">
                <input type="search" className="input-container"  onChange={this.onChangeInput} placeholder="Search by doctor's name or specialization..." value={inputValue} />
                </div>
                </nav>
                <ul className="doctors-list">
                {updatedDoctorsData.map(each=>{return(
                    <li className="doctor-details-container" key={each.id}>
                      <div className="image-container">
                         <img src={each.image} className="profile-image" alt="profile-pic"/>   
                         <h2 className="fw-bold">{each.name}</h2>    
                        </div>
                        <div className="doctor-info">
                         <h1>{each.speciality}</h1> 
                         <p className="fw-medium">Availability: {each.availability}</p>
                         <p className="fw-medium">Experience: {each.experience}</p>
                         <p className="fw-medium">Status: {each.status==="Available Today"? <span className="green-dot"></span>:<span className="red-dot"></span>}<span className="fw-bolder">{each.status}</span></p>
                         <Link to={`/DoctorProfile/${each.id}`} className="link-item" key={each.id}> 
                         <button className="btn btn-primary me-3 button-styling">More Details</button> 
                         </Link>
                         {each.status==="Available Today"? 
                          <Link to={`/BookAppointment`} className="link-item" key={each.id}> 
                           <button className="btn btn-primary button-styling">Book Appointment</button> 
                            </Link>
                          :
                          <button className="btn btn-primary button-styling disabled" aria-label="Close">Book Appointment</button>
                         }
                        </div>
                        

                       </li>

                      )})}
                      </ul> 
            </div>
        )
    }
}


export default Home 