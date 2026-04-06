require('dotenv').config()
const express = require('express')
const app = express()
const port = 3000

const github = {
  "login": "SupashCodes",
  "id": 220460214,
  "node_id": "U_kgDODSP0tg",
  "avatar_url": "https://avatars.githubusercontent.com/u/220460214?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/SupashCodes",
  "html_url": "https://github.com/SupashCodes",
  "followers_url": "https://api.github.com/users/SupashCodes/followers",
  "following_url": "https://api.github.com/users/SupashCodes/following{/other_user}",
  "gists_url": "https://api.github.com/users/SupashCodes/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/SupashCodes/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/SupashCodes/subscriptions",
  "organizations_url": "https://api.github.com/users/SupashCodes/orgs",
  "repos_url": "https://api.github.com/users/SupashCodes/repos",
  "events_url": "https://api.github.com/users/SupashCodes/events{/privacy}",
  "received_events_url": "https://api.github.com/users/SupashCodes/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": "Supash",
  "company": null,
  "blog": "",
  "location": "Mumbai",
  "email": null,
  "hireable": null,
  "bio": "Passionate developer. keen in learning and developing more.\r\n",
  "twitter_username": null,
  "public_repos": 3,
  "public_gists": 0,
  "followers": 1,
  "following": 0,
  "created_at": "2025-07-12T07:10:07Z",
  "updated_at": "2026-03-30T11:05:11Z"
}

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/twitter', (req, res) => {
  res.send('hiteshdotcom')
})
app.get('/github', (req, res) => {
  res.json(github)
})



app.listen(process.env.port, () => {
  console.log(`Example app listening on port ${port}`)
})