import Socials from "./Socials.react.js";
const castPhotos = require.context("../img", true);

function Bio(props) {
  const member = props.bio;
  const photo = castPhotos(member.photo);

  const content = (
    <>
      <h4 className="text-white">{member.name}</h4>
      <Socials socials={member.socials} showHeader={false} />
      {member.blurb != null ? <p className="mb-0 text-white-50">{member.blurb}</p>: null}
      <br />
      <p className="mb-0 text-white-50">
        <b>Roles:</b> {member.roles}
      </p>
      {member.voiceOf != null ? (
        <>
          <br />
          <p className="mb-0 text-white-50"><b>Voice of:</b></p>
          {Object.entries(member.voiceOf).map(([season, characters]) => (
            <p className="mb-0 text-white-50" key={season}>
              {season}: {characters}
            </p>
          ))}
          <p className="mb-0 text-white-50">...and various others.</p>
        </>
      ) : null}
      <br />
      <p className="mb-0 text-white-50">
        For full credits, visit{' '}
        <a className="text-white-50" href={member.imdb} target="_blank" rel="noreferrer">IMDb
          <i className="fa-solid fa-arrow-up-right-from-square"></i>
        </a>
      </p>
    </>
  );

  if (props.flavor === "A") {
    return (
      <div className="row gx-0 justify-content-center bio-row">
        <div className="col-lg-6 bio-image-col">
          <div className="bio-image-wrapper">
            <img className="bio-image" src={photo} alt={member.name} />
          </div>
        </div>
        <div className="col-lg-6 bio-content-col">
          <div className="bg-black text-center h-100 project">
            <div className="d-flex h-100">
              <div className="project-text w-100 my-auto text-center text-lg-left">
                {content}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  } else {
    return (
      <div className="row gx-0 justify-content-center bio-row">
        <div className="col-lg-6 bio-image-col">
          <div className="bio-image-wrapper">
            <img className="bio-image" src={photo} alt={member.name} />
          </div>
        </div>
        <div className="col-lg-6 order-lg-first bio-content-col">
          <div className="bg-black text-center h-100 project">
            <div className="d-flex h-100">
              <div className="project-text w-100 my-auto text-center text-lg-right">
                {content}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default Bio;
