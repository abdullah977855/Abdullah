const Student_Detail = () => {
    return(
        <>
            <div id="student-detail-container">
                <h1>Student Detail</h1>
                <img src="https://img.magnific.com/premium-photo/indian-student-boy-smiling-background-portrait-isolated_53876-1190910.jpg?semt=ais_hybrid&w=740&q=80" alt="Student-Picture" id="student-image" />
                <div className="detail"><span className="bold-applied">Name : </span>Rehan</div>
                <div className="detail"><span className="bold-applied">Father Name : </span>Rizwan</div>
                <div className="detail"><span className="bold-applied">Qualification : </span>Intermediate</div>
                <div className="detail"><span className="bold-applied">Age : </span>19</div>
                <div className="detail"><span className="bold-applied">Phone no : </span>0312-5285666</div>
                <div className="detail"><span className="bold-applied">Email : </span>rehan455@gmail.com</div>
            </div>
            <hr />
        </>
    )
}

export default Student_Detail