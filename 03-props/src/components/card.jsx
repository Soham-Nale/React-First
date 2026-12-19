import {Bookmark} from 'lucide-react';

let Card = (properties)=>{

    let job  = properties.job;

    return(
         <div className="card">
            <div className="top">
                <img src={job.logo} alt={job.company} />

                <button>
                    Save <Bookmark />
                </button>
            </div>
            <div className="center">
                <p>
                    <span>{job.company}</span>
                    <span>{job.posted}</span>
                </p>
                <div>
                    <h3>{job.title}</h3>
                </div>
                <div>
                    <span>{job.jobType}</span>
                    <span>{job.level}</span>
                </div>
            </div>
            <hr />
            <div className="bottom">
                <div className="money">
                    <h5>{job.salary}</h5>
                    <span className="location">
                        {job.location}
                    </span>
                </div>

                <div>
                    <button>Apply Now</button>
                </div>
            </div>
        </div>
    );
}

export default Card;