# Clash of the claws Fullstack

### 1. Run Application

~~~bash
# install front-end package
$ npm install --force
# install back-end package
$ cd ./amplify/backend/function/claclawsBackend/src
$ npm install

# run server(in root dir)
$ npm run dev:start-both
~~~



### 2. Rule:

1) donot use git add . because .gitignore file is repliable. Use git add <file_name>, If some file should not be added, use git reset <file_name>.
2) In schema, the unique: true sometimes doesnot work, so write code in controller to avoid duplicated fields.
3) after update the schema, reconnect and update the schema in mongoose atlas tool.
4) naming convention: eg. studentScore (not studentscore)

5) go to main branch  ->  git checkout(switch) main
6) make sure you are in the latest main branch  ->  (git fetch)git pull
7) create your own branch   ->   git checkout <your own branch name>    please follow the branch naming convention
8) write code
9) git status  ->  it will show when file you updated code
10) git add the files you want to push   ->     git add <file_name>
11) git commit -m "commit message"
12) git push
      9  copy the command it gives to you and press enter



### 3. Log:

###### 2023/10/18

- Frontend: add products button to navbar for the new products page
- Frontend: add highlight to active navigation selection

###### 2023/10/17

- Frontend: change the banner image to text
- stripe payment test mode: finished, accept one-time payment and subscription in a period of time.

###### 2023/10/13

- Blogs: finish all the blog data
- Home Page: improve the performance
- NFT Page: update the NFT images and add customer reviews
- About Us: add trailer video

###### 2023/10/06

- new feature: add a test route to test user auth: /test/test
- new feature: donation payment test finish

###### 2023/10/05

- bug fix: claim extra reward failed because of invalid name  

###### 2023/10/02

- new feature: inventory-v2.0, get inventory by category
- new API: clean inventory in test route

###### 2023/09/29

- upgrade dailyReward api for public
- upgrade extraReward api for public
- finish the forgot password api
- finish the get inventory for public api v1.0

###### 2023/08/29:

- update date format
- fix bugs: pagination and search for message and announcement
- fix bugs: user login
- Standardized Variable Naming for announcement and message
- finish the pagination and search feature for prize

###### 2023/08/25:

- set upload maximum size for safety
- set params maximum size for safety
- upgrade the s3 delete logic for v3-sdk



###### 2023/08/24:

- update app.js with safe guard
- rewrite the route
- upgrade sdk from v2 to v3
- add limitation for upload files for safe 

###### 2023/08/23: 

- register API are updated to fit the new register UI
