import React from 'react'

export default function WhatsOnYourMind({resData}) {
  return (
    <div>
        <h1>What's on your Mind</h1>
        <div className="whats-on-your-mind">
            <input type="text" placeholder="Share your thoughts..." />
            <button>Post</button>
        </div>
        <div className="thoughts-list">
            <div className="thought">
                <p>{resData.info?.name || resData.name} shared a thought.</p>
            </div>
            <div className="thought">
                <p>{resData.info?.cuisines?.join("-") || resData.cuisines?.join("-")} is delicious!</p>
            </div>
            <div className="thought">
                <p>Rating: {resData.info?.avgRating || resData.avgRating}</p>
            </div>
        </div>
    </div>
  )
}
