
1. After server creation, create index.js,.env,gitignore.
2. In index.js,
                                    | Purpose                       | Code               |
                    | ----------------------------- | ------------------ |
                    | Create Express app            | `express()`        |
                    | Enable frontend communication | `cors()`           |
                    | Parse JSON requests           | `express.json()`   |
                    | Load environment variables    | `dotenv`           |
                    | Start server                  | `app.listen(PORT)` |
                    | Test route                    | `app.get('/')`     |

                    const express = require('express')
                    require('dotenv').config()
                    const cors = require('cors')

                    const dailyRepServer = express()

                    dailyRepServer.use(cors())
                    dailyRepServer.use(express.json())

                    const PORT = 3000 || process.env.PORT

                    dailyRepServer.listen(PORT,()=>{
                        console.log(`dailyrep server running at port ${PORT}`);
                        
                    })

                    dailyRepServer.get('/',(req,res)=>{
                        res.status(200).send('DailyRep server is running')
                    })

3. Then create database in Mongodb, here i created DailyRepDB with a collection named exercises.

4. Next create a folder config for controlling the connections.

5. Inside config, create connection.js.

6. connecting your Express backend to MongoDB using Mongoose
                 
                const mongoose = require('mongoose')

                const connectionString = process.env.CONNECTIONSTRING

                mongoose.connect(connectionString).then((res)=>{
                    console.log('Database connected with DailyRepDB');
                }).catch((err)=>{
                    log('Error connecting to database', err);
                })

                    | Line                           | Purpose                       |
                    | ------------------------------ | ----------------------------- |
                    | `require('mongoose')`          | Import Mongoose library       |
                    | `process.env.CONNECTIONSTRING` | Get MongoDB URL from `.env`   |
                    | `mongoose.connect()`           | Attempt to connect to MongoDB |
                    | `.then()`                      | Runs when connection succeeds |
                    | `.catch()`                     | Runs when connection fails    |


7. require('./config/connection')
        ➡️ runs the connection.js file
        ➡️ establishes the MongoDB connection when the server starts
        ➡️ keeps your main file (index.js) clean and organized.

8. insert the document in mongodb from https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/dist/exercises.json to exercises.

9. We want to create models folder and exercisesModel.js.

10.    | Option         | Purpose                     | Example                       | Example Value       |
        | -------------- | --------------------------- | ----------------------------- | ------------------- |
        | `type: String` | Data type is text           | `{ type: String }`            | `"push-up"`         |
        | `[String]`     | Array of strings            | `{ type: [String] }`          | `["abs", "biceps"]` |
        | `enum`         | Restrict to specific values | `enum: ['beginner','expert']` | `"beginner"`        |
        | `default`      | Auto value if missing       | `default: 'body only'`        | `"body only"`       |
        | `required`     | Must be present             | `required: true`              | ❌ Error if missing  |


    | Field              | Type                                           | Purpose                                         |
    | ------------------ | ---------------------------------------------- | ----------------------------------------------- |
    | `name`             | `String`                                       | Exercise name (e.g. “3/4 Sit-Up”)               |
    | `force`            | `String`                                       | Indicates type of force used (push/pull/static) |
    | `level`            | `String`                                       | Difficulty level (beginner/intermediate/expert) |
    | `mechanic`         | `String`                                       | Whether it’s compound or isolation              |
    | `equipment`        | `String`                                       | e.g. “body only”, “barbell”, “machine”          |
    | `primaryMuscles`   | `[String]`                                     | Main muscles targeted                           |
    | `secondaryMuscles` | `[String]`                                     | Supporting muscles                              |
    | `instructions`     | `[String]`                                     | Step-by-step guide                              |
    | `category`         | `String`                                       | Type of exercise (usually “strength”)           |
    | `images`           | `[String]`                                     | Image URLs/paths                                |
    | `id`               | `String`                                       | Unique identifier from ExerciseDB               |
    | `timestamps`       | Adds `createdAt` and `updatedAt` automatically |                                                 |

    
    const exercises = mongoose.model('exercises',exercisesSchema);
    module.exports = exercises; 

11. Create a folder controllers, and file exercisesController.js.

12.             | Category        | Range   | Description          |
                | --------------- | ------- | -------------------- |
                | ✅ Success      | 200–299 | Request worked       | 
                | ⚠️ Client Error | 400–499 | Problem with request |
                | 💥 Server Error | 500–599 | Problem with backend |
                | ↪️ Redirect     | 300–399 | Resource moved       |


    | Action              | Status Code | Example                                                   |
    | ------------------- | ----------- | --------------------------------------------------------- |
    | Fetch all exercises | 200         | `res.status(200).json(exercises)`                         |
    | Create new workout  | 201         | `res.status(201).json({ message: "Workout created" })`    |
    | Invalid body data   | 400         | `res.status(400).json({ message: "Missing fields" })`     |
    | Not found           | 404         | `res.status(404).json({ message: "Exercise not found" })` |
    | DB or server crash  | 500         | `res.status(500).json({ message: "Server error" })`       |

13.     find() → Always returns an array

        findOne() & findById() → Return single object or null

        { new: true } → Returns updated document instead of old one

        await → Always use with async functions

14. Mongodb methods
| **Category**       | **Method**            | **Purpose**                       | **Example**                                                                  |
| ------------------ | --------------------- | --------------------------------- | ---------------------------------------------------------------------------- |
| 🟢 **Create**      | `save()`              | Save a new document instance      | `new Exercise(data).save()`                                                  |
|                    | `create()`            | Create and save directly          | `Exercise.create(data)`                                                      |
|                    | `insertMany()`        | Insert multiple documents         | `Exercise.insertMany(array)`                                                 |
| 🔵 **Read (Find)** | `find()`              | Get all matching documents        | `Exercise.find({ level: "beginner" })`                                       |
|                    | `findOne()`           | Get first matching document       | `Exercise.findOne({ name: "Push-up" })`                                      |
|                    | `findById()`          | Get document by `_id`             | `Exercise.findById(id)`                                                      |
|                    | `select()`            | Return only specific fields       | `Exercise.find().select("name level")`                                       |
|                    | `limit()`             | Limit number of results           | `Exercise.find().limit(10)`                                                  |
|                    | `skip()`              | Skip results (pagination)         | `Exercise.find().skip(10)`                                                   |
|                    | `sort()`              | Sort results ascending/descending | `Exercise.find().sort({ name: 1 })`                                          |
| 🟡 **Update**      | `updateOne()`         | Update first matching document    | `Exercise.updateOne({ name: "Push-up" }, { $set: { level: "expert" } })`     |
|                    | `updateMany()`        | Update all matching documents     | `Exercise.updateMany({ category: "strength" }, { $set: { force: "push" } })` |
|                    | `findByIdAndUpdate()` | Update by `_id` and return doc    | `Exercise.findByIdAndUpdate(id, { level: "intermediate" }, { new: true })`   |
|                    | `replaceOne()`        | Replace an entire document        | `Exercise.replaceOne({ id: "x1" }, newData)`                                 |
| 🔴 **Delete**      | `deleteOne()`         | Delete one document               | `Exercise.deleteOne({ name: "Push-up" })`                                    |
|                    | `deleteMany()`        | Delete multiple documents         | `Exercise.deleteMany({ category: "strength" })`                              |
|                    | `findByIdAndDelete()` | Delete by `_id`                   | `Exercise.findByIdAndDelete(id)`                                             |
| 🧠 **Other**       | `countDocuments()`    | Count matching docs               | `Exercise.countDocuments({ level: "beginner" })`                             |
|                    | `distinct()`          | Get unique values from a field    | `Exercise.distinct("primaryMuscles")`                                        |
|                    | `aggregate()`         | Run advanced queries / grouping   | `Exercise.aggregate([...])`                                                  |

15. In exerciseController.js,
| Line / Part                                              | Description                                                   | Purpose                                 |
| -------------------------------------------------------- | ------------------------------------------------------------- | --------------------------------------- |
| `const exercises = require('../models/exercisesModel');` | Imports the **Exercise model** from your Mongoose schema file | Allows database queries using the model |
| `exports.getAllExercises = async(req, res) => { ... }`   | Exports an **async controller function**                      | Used in routes to handle requests       |
| `console.log('inside getAllExercisesController');`       | Logs message in terminal                                      | Confirms the controller was called      |
| `const allExercises = await exercises.find()`            | Fetches **all documents** from the `exercises` collection     | Reads all exercise data from MongoDB    |
| `res.status(200).json(allExercises)`                     | Sends fetched data with HTTP **200 (OK)**                     | Returns all exercises as JSON response  |
| `catch(err) { res.status(401).json(err) }`               | Handles errors if fetching fails                              | Returns **401** with error info         |

| Part                                  | Function                                |
| ------------------------------------- | --------------------------------------- |
| `require('../models/exercisesModel')` | Imports the Exercise model              |
| `getAllExercises`                     | Async controller to fetch all exercises |
| `exercises.find()`                    | Retrieves all records from MongoDB      |
| `res.status(200).json(allExercises)`  | Sends success response with data        |
| `catch(err)`                          | Returns error if fetching fails         |


16. Create a folder routes and file router.js

| Line / Part                                                                  | Description                                                 |
| ---------------------------------------------------------------------------- | ----------------------------------------------------------- |
| `const express = require('express')`                                         | Imports Express framework                                   |
| `const exercisesController = require('../controllers/exercisesController')`  | Imports controller functions                                |
| `const router = express.Router()`                                            | Creates a new router instance                               |
| `router.get('/allexercises', exercisesController.getAllExercisesController)` | Defines GET route → calls controller to fetch all exercises |
| `module.exports = router`                                                    | Exports router for use in `index.js`                        |


 and we must import routes.js in index.js and use router in it.

    const router = require('./routes/router')

    dailyRepServer.use('./api',router)

17. | Concept                               | Explanation                                        |
    | ------------------------------------- | -------------------------------------------------- |
    | **HttpClient**                        | Angular service for HTTP requests                  |
    | **HttpClientModule**                  | Must be imported in `AppModule` to use HttpClient  |
    | **@Injectable({providedIn: 'root'})** | Makes service globally available                   |
    | **Observable**                        | Returned by HttpClient; you subscribe to get data  |
    | **Service**                           | Encapsulates API calls, reusable across components |

18. Open app.config.ts from frontend and in providers, provideHTTPClient.

19. Create a service ng g s services/api and apply dependencyinjection within the constructor.

20. constructor(private http: HttpClient){}

21. Then copy the server url ie; localhost:3000 and assign it to a variable.
       
       server_Url = 'http://localhost:3000';

22. getAllExercisesAPI(){
        return this.http.get(`${this.server_Url}/api/allExercises`)
    }

23. create ng g c pages/exercises

     In exercise.ts, 
        | Line / Part                          | Description                                                              |
        | ------------------------------------ | ------------------------------------------------------------------------ |
        | `getAllExercises()`                  | Function to fetch exercise data from backend                             |
        | `this.api.getAllExercisesAPI()`      | Calls API service method that sends a GET request to `/api/allExercises` |
        | `.subscribe((res:any)=>{ ... })`     | Subscribes to the Observable to receive data asynchronously              |
        | `this.allExercises = res.slice(0,6)` | Stores only the first 6 exercises from the response                      |
        | `console.log(this.allExercises)`     | Logs the 6 exercises to the browser console for debugging                |

    allExercises:any=[]

    constructor(private api: Api){}

    ngOnInit(){
    this.getAllExercises()
  }

    | Line / Part              | Description                                                    |
    | ------------------------ | -------------------------------------------------------------- |
    | `ngOnInit()`             | Angular lifecycle hook that runs once after component creation |
    | `this.getAllExercises()` | Calls the function to fetch exercises when the component loads |

24. In exercise.html,
        Make a card for displaying exercises and apply  
        @if(allExercises.length>0{ 
            @for (exercise of allExercises; track $index) {...}
            }@else{...})
        for that div.
        Apply bindings for name,category,level etc.


| **Binding Type**      | **Syntax**             | **Direction**        | **Purpose**          | **Example**                              |
| --------------------- | ---------------------- | -------------------- | -------------------- | ---------------------------------------- |
| **Interpolation**     | `{{ value }}`          | Component ➜ Template | Display data         | `<h1>{{ title }}</h1>`                   |
| **Property Binding**  | `[prop]="value"`       | Component ➜ Template | Set element/property | `<img [src]="imgUrl">`                   |
| **Attribute Binding** | `[attr.name]="value"`  | Component ➜ Template | Set HTML attribute   | `<td [attr.colspan]="2"></td>`           |
| **Class Binding**     | `[class.name]="cond"`  | Component ➜ Template | Toggle CSS class     | `<div [class.active]="isActive"></div>`  |
| **Style Binding**     | `[style.prop]="value"` | Component ➜ Template | Apply inline style   | `<p [style.color]="color"></p>`          |
| **Event Binding**     | `(event)="fn()"`       | Template ➜ Component | Handle user event    | `<button (click)="save()">Save</button>` |
| **Two-Way Binding**   | `[(ngModel)]="value"`  | Component ⇄ Template | Sync data both ways  | `<input [(ngModel)]="name">`             |

25. Set up the filter section using selection box.

26. In exercise.ts,
    allExercises:any=[]

    getAllExercises(){
        this.api.getAllExercisesAPI().subscribe((res:any)=>{
          this.allExercises = res
          console.log(this.allExercises);
          }}

          For category,
                categoryArray:any=[]
                this.allExercises.forEach((item:any)=>{
            !this.categoryArray.includes(item.category) && this.categoryArray.push(item.category)
          })
          console.log(this.categoryArray);

        And similarly for level,equipment.
        For the primaryMuscle it is quite diff. because it is an array.So we want to create an array and add the value after map and flat.


         primaryMusclesArray:any=[]
         flatprimaryMuscles:any=[]
         const primaryMuscles = this.allExercises.map((item:any)=>item.primaryMuscles)
            // console.log(primaryMuscles.flat(Infinity));

           const flatprimaryMuscles = primaryMuscles.flat(Infinity)
           flatprimaryMuscles.forEach((item:any)=>{
            !this.primaryMusclesArray.includes(item) && this.primaryMusclesArray.push(item)
           })
           console.log(this.primaryMusclesArray);

        Make similar changes that have done in previous ones. for level,equipment etc.

27. Next we want to filter these exercises.
        dummyAllExercises:any=[]

        selectedCategory: string = 'All';
        selectedLevel: string = 'All';
        selectedEquipment: string = 'All';
        selectedMuscle: string = 'All';

        filterAllExercises() {
        this.allExercises = this.dummyAllExercises.filter((item: any) => {
        return (
        (this.selectedCategory === 'All' || item.category?.toLowerCase() === this.selectedCategory.toLowerCase()) &&
        (this.selectedLevel === 'All' || item.level?.toLowerCase() === this.selectedLevel.toLowerCase()) &&
        (this.selectedEquipment === 'All' || item.equipment?.toLowerCase() === this.selectedEquipment.toLowerCase()) &&
        (this.selectedMuscle === 'All' || item.primaryMuscles?.includes(this.selectedMuscle))
        );
        });
    }

        // ✅ Optional reset button
        resetFilters() {
            this.selectedCategory = 'All';
            this.selectedLevel = 'All';
            this.selectedEquipment = 'All';
            this.selectedMuscle = 'All';
            this.allExercises = [...this.dummyAllExercises];
        }

        
         <label class="block">
          <span class="font-medium text-sm">Primary Muscle</span>
          <select [(ngModel)]="selectedMuscle" (change)="filterAllExercises()" class="w-full border rounded p-2 mt-1 text-sm bg-zinc-900">
            <option>All</option>
             @for (primaryMuscle of primaryMusclesArray; track $index) {
              <option>{{primaryMuscle}}</option>
            }
          </select>
        </label>

         <button (click)="resetFilters()" class="bg-gray-700 text-white rounded p-2">Reset Filters</button>

        similarly apply ngModel for other ones.

28.  Now we want to use input search
        So we want to create Pipe called search using ng g p pipe/search

        then transform(allExercises: any[], searchKey: String): any[] {
        let result:any = [];
        if(!allExercises || searchKey == ""){
        return allExercises;
        }
        result = allExercises.filter((item:any)=>item.name.toLowerCase().includes(searchKey.toLocaleLowerCase())
        )
        return result;

        }

        We have created search pipe in this and add logic in that. But we are not using it because, we can use it with filter . which means 
        we can add the logic in the exercise.ts file itself .

        filterAllExercises() {

        const query = this.searchKey.toLowerCase();
         (query === '' || item.name.toLowerCase().includes(query))
      };


      <!-- <changed> -->
          this.allExercises.forEach((item:any)=>{
                !this.categoryArray.includes(item.category) && this.categoryArray.push(item.category)
              })
              console.log(this.categoryArray);
    
      <!-- </changed> -->
      this similar codes are changed into

       getAllExercises() {
            this.api.getAllExercisesAPI().subscribe((res: any) => {
            this.allExercises = res;
            this.dummyAllExercises = [...res];

            // Unique arrays using Set
            this.categoryArray = [...new Set(res.map((item: any) => item.category))];
            this.levelArray = [...new Set(res.map((item: any) => item.level))];
            this.equipmentArray = [...new Set(res.map((item: any) => item.equipment))];
            this.primaryMusclesArray = [
                ...new Set(res.flatMap((item: any) => item.primaryMuscles))
            ];
            });
        }

| Line                                         | What it Does                                                                | Why it’s Better                      |
| -------------------------------------------- | --------------------------------------------------------------------------- | ------------------------------------ |
| `res.map((item) => item.category)`           | Extracts all category names                                                 | Simpler than a manual loop           |
| `new Set(...)`                               | Removes duplicates                                                          | Automatically filters unique items   |
| `[...new Set(...)]`                          | Converts Set back to an array                                               | Easy to use in template              |
| `res.flatMap((item) => item.primaryMuscles)` | Flattens nested arrays (e.g. `[['Chest'], ['Arms']]` → `['Chest', 'Arms']`) | Handles array-in-array automatically |
| Logging one object                           | Groups related data clearly                                                 | Easier to debug                      |


29. After pagination, we used to create a reviewModel, reviewController and adding the routes for that and testing it with postman.

30. In api.ts ie; api.service.ts file,

         addReviewAPI(requestBody: any){
        return this.http.post(`${this.server_Url}/api/addReview`, requestBody)
}

  <!-- we are just stopping review session and can continue later, it is in class 3 vid -->

31. Then we designed Login and Register.
        In register.ts, 
        | Part              | Purpose                                        |
| ----------------- | ---------------------------------------------- |
| `FormGroup`       | Holds all the form fields                      |
| `FormBuilder`     | Creates form controls easily                   |
| `Validators`      | Enforces validation rules                      |
| `register()`      | Checks if form is valid and handles submission |
| `formControlName` | Binds each input to its respective control     |

    This creates a variable named registerForm of type FormGroup.

A FormGroup represents the entire form and holds multiple form controls (each input field).

It allows you to access, validate, and manage all form values together.

private fb: FormBuilder

This injects Angular’s FormBuilder service.

It simplifies creating reactive forms instead of manually creating each FormControl.

🔸 this.fb.group({...})

This creates a FormGroup using the FormBuilder.

Inside the group, each key (like username, email, password) represents a FormControl.

"" → Default value is empty.

Validators.required → Field must not be empty.

Validators.pattern('[a-zA-Z0-9]*') → Only letters and numbers allowed (no spaces or symbols).

32. Next in html, form tag, [FormGroup] = "registerForm" (ngSubmit)="register()"
        in input tag, name="username" formControlName="username"  -in the case of username 
        and similarly in email,password etc.
        Also button type = submit

        we also apply an eye button for password visibility to show and mask.
        
        showPassword:boolean=false;

         togglePasswordVisibility() {
         this.showPassword = !this.showPassword;
        }

33. Next we have to apply validation in html to show invalid username or any other fields if they are.

        
      @if(registerForm.get('username')?.errors && registerForm.get('username')?.touched){
      <div class="text-red-600">Invalid Username!</div>
      }

34. In mongodb, create a new collection users, then inserted an admin details;
        
                username
                "Dailyrep Admin"
                email
                "admin@dailyrep.com"
                password
                "admin123"
                role
                "Admin"

35. Then created userModel, userController.js,
        In that bcrypt is used for secured password operations.

        User submits registration form (Angular).

        Angular sends { username, email, password } to /api/register.

        This controller:

        Checks if email exists

        Hashes password

        Saves new user

        Sends response back → “User created successfully”

        module.exports = exports;

36. In router.js,
        // add-user route
        router.post('/register',userController.addUserController)

        In postman check by sending the data.

37. In api.ts, addRegisterAPI(requestBody: any){
        return this.http.post(`${this.server_Url}/api/register`, requestBody)
}

    And in register.ts, constructor(private fb:FormBuilder,private api:Api,private router:Router)

38. register.ts,
         // api call
            this.api.addRegisterAPI({username,email,password}).subscribe({
              next:(res:any)=>{
                alert(`Welcome ${res.username},Please Login to Explore!`);
                 this.router.navigateByUrl('/login')
                 this.registerForm.reset();
              },
              error:(reason:any)=>{
                alert(reason.error);
                this.registerForm.reset();
              }
            });

39. | Step | Component           | Action                   | Result                                |
| ---- | ------------------- | ------------------------ | ------------------------------------- |
| 1️⃣  | `RegisterComponent` | Calls `/api/register`    | User saved in DB, redirected to Login |
| 2️⃣  | `LoginComponent`    | Calls `/api/login`       | JWT + user stored in sessionStorage   |
| 3️⃣  | `HeaderComponent`   | Checks sessionStorage    | Shows username & Logout               |
| 4️⃣  | `Logout()`          | Clears sessionStorage    | Back to Login/Register                |
| 5️⃣  | Refresh             | Header auto-detects user | Persists login state                  |


40.                         ┌────────────────────────────────────────┐
                            │             🧍 User Actions            │
                            └────────────────────────────────────────┘
                                            │
                                            ▼
                                    ┌────────────────┐
                                    │ Register Page  │
                                    └────────────────┘
                                            │
                                            │ (1) Fill form → click Register
                                            ▼
                                    ┌──────────────────────────────────────────────┐
                                    │  Angular → this.api.addRegisterAPI({...})     │
                                    └──────────────────────────────────────────────┘
                                            │
                                            ▼
                                    ┌────────────────────────────┐
                                    │ Backend (/api/register)    │
                                    │  - Saves new user in DB    │
                                    └────────────────────────────┘
                                            │
                                            ▼
                                ✅ Response → “Registered Successfully”
                                            │
                                            ▼
                                    🔄 Angular redirects → `/login`
                                            │
                            ────────────────────────────────────────────────────────────
                                            ▼
                                    ┌────────────────┐
                                    │  Login Page    │
                                    └────────────────┘
                                            │
                                            │ (2) Enter email + password
                                            ▼
                                    ┌──────────────────────────────────────────────┐
                                    │  Angular → this.api.loginAPI({...})           │
                                    └──────────────────────────────────────────────┘
                                            │
                                            ▼
                                    ┌────────────────────────────┐
                                    │ Backend (/api/login)       │
                                    │  - Validates credentials   │
                                    │  - Sends user + JWT token  │
                                    └────────────────────────────┘
                                            │
                                            ▼
                                ✅ Angular receives: { user, token }
                                            │
                                            ▼
                                ┌────────────────────────────────────────────┐
                                │ sessionStorage.setItem('user', userData)   │
                                │ sessionStorage.setItem('token', token)     │
                                │ router.navigateByUrl('/')                  │
                                └────────────────────────────────────────────┘
                                            │
                            ────────────────────────────────────────────────────────────
                                            ▼
                                    ┌────────────────┐
                                    │  Home Page     │
                                    └────────────────┘
                                            │
                                            ▼
                                    ┌──────────────────────────────────────────────┐
                                    │ HeaderComponent checks sessionStorage         │
                                    │  → Finds user info                            │
                                    │  → Displays: “Hi, {{username}}” + Logout Btn  │
                                    └──────────────────────────────────────────────┘
                                            │
                            ────────────────────────────────────────────────────────────
                                            ▼
                                👆 (3) If user clicks “Logout”
                                            │
                                            ▼
                                    ┌──────────────────────────────────────────────┐
                                    │ sessionStorage.clear()                       │
                                    │ isLoggedIn = false; router.navigateByUrl('/') │
                                    └──────────────────────────────────────────────┘
                                            │
                                            ▼
                                    🔁 Header updates → shows “Login / Register”
                            ────────────────────────────────────────────────────────────

    So the webpage is ready to login and logout, when logged in, displays hi name and a dropdown which directs to profile and logout.

41.    <!-- why “Hi {{name}}” doesn’t show up until refresh, and how the fix works. -->

                        <!-- REASON -->

    TIME  →  🕒

            1️⃣  You click Login
                ↓
                [LoginComponent] sends POST to backend.

            2️⃣  Backend responds ✅ (success)
                ↓
                LoginComponent runs:
                    sessionStorage.setItem('user', JSON.stringify(user));
                    router.navigate(['/']);   ← redirects home immediately

            3️⃣  Angular loads Home Page + HeaderComponent
                ↓
                HeaderComponent.ngOnInit() runs:
                    const user = sessionStorage.getItem('user');  // maybe still empty!

                Result → user == null ❌

                Header shows: [ Login ] button, not “Hi {{name}}”

            4️⃣  You refresh manually 🔁
                ↓
                Header loads again, now sessionStorage already has user ✅
                → “Hi Govind” finally shows


            <!-- CORRECTION -->

            In header.ts,

            constructor(private router: Router) {
            this.router.events.subscribe(event => {
                if (event instanceof NavigationEnd) {
                this.checkUserLogin();
                }
            });
            }


        TIME  →  🕒

                1️⃣  You click Login
                    ↓
                    Backend responds ✅
                    sessionStorage.setItem('user', JSON.stringify(user));
                    router.navigate(['/']);  ← redirect

                2️⃣  Angular loads HeaderComponent
                    ↓
                    First check — might miss the user (same as before)
                    → not logged in yet ❌

                3️⃣  A moment later...
                    Angular emits NavigationEnd 🌀
                    ↓
                    Header hears it and runs checkUserLogin() again:
                        const user = sessionStorage.getItem('user'); // now it's there ✅

                4️⃣  Header updates instantly
                    → “Hi Govind” appears 🎉

42. Now we are going to do view-exercises
    ng g c pages/view-exercise
    set up path: exercise/:id/view

    In exercises.html, call function in img, <img
          (click)="viewExercise(exercise._id)"

          Next we want to define our function in ts,
          First checking if user is logged in using sessionstorage.

            constructor(private api: Api,private router:Router) {}
            viewExercise(exerciseId: string){
            if(sessionStorage.getItem('token')){
            // view exercise details page
            this.router.navigateByUrl(`/exercise/${exerciseId}/view`);
            }else{
            alert('Please login to view exercise details.');
            }
        }

    we got an error ie;
        when we click the image ,it navigates to the view but suddenly redirects to hone page.That is because earlier we used to
        keep the img tag inside <a> tag and href="" is set to home page. So removed href.

43. Inside exerciseController.js

        // getExerciseController

    exports.getAExerciseController = async(req,res)=>{
        console.log('inside getARecipeController');
        // we want to get a dynamic value from the url
        const {id} = req.params
        try{
            const exerciseDetails = await exercises.findById({_id:id})
            res.status(200).json(exerciseDetails)
        }catch(err){
            res.status(401).json(err)
        }
        
    }

44. Next create a folder in server called middlewares, inside that create a file jwtMiddleware.js
        <!-- a token will be seen in the header part of the request -->
        const jwt = require('jsonwebtoken');

            const jwtMiddleware = (req,res,next)=>{
                console.log("inside jwtMiddleware");
                const token = req.headers['authirization'].split("")[1];
                if(token){
                    try{
                        const jwtResponse = jwt.verify(token,process.env.JWTPASSWORD)
                        req.userId = jwtResponse.userId
                        next();
                    }catch(err){
                        res.status(401).json("Authorization Failed, Please Login Again")
                    }
                }else{
                    res.status(404).json("Authorization Failed, Token Missing")
                }
            }
            module.exports = jwtMiddleware;

45. Next router.js
        router.get('/exercise/:id/view',jwtMiddleware,exercisesController.getAExerciseController)

46. I caught up with another issue, ie; 
        create get a request named get request in postman and update the path 
                http://localhost:3000/api/exercise/68edfc2203f93ee7eb81e9b4/view

                where the id is of one of the exercise (Hamstring) and it has to be copied by logging in with same user
                as we are checking in postman.

                Then in headers section, set 'Authorisation' as key and 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2OTBhMWIyMDgzNGY4ZWE0YTdiZWU0ZDEiLCJpYXQiOjE3NjI5MzYwOTh9.BwPNb9sxuKweDxo4PM6_IVd9XVSJaKXuvOhridq92pk' 

                the token is taken from login request sent.

                The error is detected where i missed a space in     const token = req.headers['authorization'].split(" ")[1];
                after split and authorisation spell incorrect also.

                After correcting it worked.

47. Next is Api call in service.ts,
        First we want to do api call and in this case, we want headers (token) in the last part of the call that we want to get from 
        the sessionstorage after login. So we want to create another function to append the headers and make it reusable for any other
        operations also.

        | Function              | Purpose                                                                   | Notes                                                     |
| --------------------- | ------------------------------------------------------------------------- | --------------------------------------------------------- |
| `appendToken()`       | Creates a reusable Authorization header using the JWT from sessionStorage | Helps authenticate protected API routes                   |
| `viewExerciseAPI(id)` | Fetches a single exercise by ID                                           | Needs `{ headers: this.appendToken() }` to send the token |


    appendToken(){
        let headers = new HttpHeaders()
        const token = sessionStorage.getItem('token')
        if(token){
          headers = headers.append("Authorization", `Bearer ${token}`)
        }
        return {headers}
      }

      viewExerciseAPI(exerciseId: string){
        return this.http.get(`${this.server_Url}/api/exercise/${exerciseId}/view`,this.appendToken())
      }

48. Set up dynamic path: use column(:) along with the variable of url .
    Set up page not found use path as **
    Access the dynamic value from a url.Use ActivateRoute class.


    exerciseId:string=""
  exercise:any={}

    constructor(private route:ActivatedRoute, private api:Api){}

    ngOnInit(){
      this.route.params.subscribe((res:any)=>{
        this.exerciseId = res.id
        console.log(this.exerciseId);
        this.getExerciseDetails(this.exerciseId);
      })
    }

    getExerciseDetails(exerciseId:string){
      this.api.viewExerciseAPI(exerciseId).subscribe((res:any)=>{
        this.exercise = res
        console.log(this.exercise);
        
      })
}

49. Design view-exercise page.
    code in html,
    and i also add some code in app.ts ie; when we goto pages, the scroll bar can be there in the position where we used recently.
    So to automatically gets in top,

        constructor(private router: Router) {
        this.router.events.subscribe((event) => {
            if (event instanceof NavigationEnd) {
            window.scrollTo(0, 0);
            }
        });
        }

50. Designed view-exercise.html
51. Next is downloadModel.js
        Then downloadExercisesController, add routes in routes.js,
        put method because we must have the list of users downloading datas in our admin panel.
        check post req in postman
        chek whether value of count is incrementing when sending req.

52. Then in view-exercise.ts,
        
                // generatePDF()
                generatePDF() {
                const pdf = new jsPDF();

                let y = 20; // starting y-position

                pdf.setFontSize(16);
                pdf.setTextColor("Orange");
                pdf.text(this.exercise.name, 10, y);

                // Add small gap
                y += 10;

                pdf.setFontSize(12);
                pdf.setTextColor("Black");

                pdf.text(`Level: ${this.exercise.level}`, 10, y);
                y += 7;

                pdf.text(`Category: ${this.exercise.category}`, 10, y);
                y += 7;

                pdf.text(`Primary Muscles: ${this.exercise.primaryMuscles}`, 10, y);
                y += 7;

                pdf.text(`Secondary Muscles: ${this.exercise.secondaryMuscles}`, 10, y);
                y += 7;

                pdf.text(`Equipment: ${this.exercise.equipment}`, 10, y);
                y += 12; // small gap before instructions

                // Handle instructions
                const instructions = Array.isArray(this.exercise.instructions)
                    ? this.exercise.instructions.join("\n")
                    : this.exercise.instructions;

                const wrappedText = pdf.splitTextToSize(`Instructions:\n${instructions}`, 180);

                pdf.text(wrappedText, 10, y);


                pdf.output("dataurlnewwindow");
                // Save PDF
                pdf.save("download-exercise.pdf");
                }

53. downloadExerciseAPI(
    <!-- server > Model > Controller > Router > Postman > Services  -->

    downloadExercise(){
    this.api.downloadExerciseAPI(this.exerciseId,this.exercise).subscribe((res:any)=>{
      this.generatePDF()
    })
  }
)

54. set up save-exercise also

55. After save exercise, get user saved exercise, delete saved exercise and get user downloaded exercise.

56. Profile design, applying saved exercises and downloaded exercises in it etc.

57. setting up profileimage,
                            getFile(event:any){
                            let uploadFile = event.target.files[0];
                            // convert the file to style styleUrl
                            let fr = new FileReader()
                            fr.readAsDataURL(uploadFile)
                            fr.onload = (event:any)=>{
                            console.log(event.target.result);
                            this.profileImage = event.target.result;
                            
                            }
                        }

                        <label class="cursor-pointer">
                        <input type="file" hidden (change)="getFile($event)" />
                        
                        <div
                        class="w-40 h-40 rounded-full overflow-hidden border-4 border-orange-500 shadow-xl hover:opacity-80 transition">
                        <img [src]="profileImage" class="w-full h-full object-cover" />
                        </div>
                        </label>

58. In userModel add profilePic, type:string and update profilePic:"" in usercontroller
        In addUserController,                 
        username, email, password: encryptedPassword,profilePic:""

        Then make change in the mongodb where we have to add profilePic:"" in all users there.

59. After creating,editUserController, editUserAPI, router ,api.ts, updateProfile, updated ngOninit with
            
            ngOnInit(){
                this.getUserDownloads();

                const user = JSON.parse(sessionStorage.getItem("user") || "")
                if(user.profilePic){
                this.profileImage = user.profilePic;
                }
            }

    for working the profile image correctly because we have set a default image there.

      profileImage:string='uploadprofile.png'

60. There were some errors also while clicking the updateProfile button.

                    1. Used appendToken() correctly

                    Ensured you returned { headers } in appendToken()

                    So that every authenticated request sends:

                    Authorization: Bearer <token>

                    2. Updated the frontend API call

                    editUserAPI() now correctly sends:

                    this.http.post(url, reqBody, this.appendToken())

                    3. Converted image file to Base64 before updating

                    Inside getFile() you used FileReader() -> readAsDataURL()

                    profileImage now correctly stores Base64 string

                    4. Updated ngOnInit() to load user profilePic

                    Fetched user from sessionStorage

                    Displayed saved profilePic if exists

                    5. Updated profile correctly after API response

                    Stored new updated user object in sessionStorage

                    Updated UI:

                    this.profileImage = res.profilePic

                    6. Backend route was already correct

                    Confirmed backend route:

                    /user/edit-profile


                    And it uses jwtMiddleware → requires token (important)

                    7. Ensured userController.editUserController updates DB

                    Updated profilePic on database

                    Returns updated user to frontend

61. Modules: are used to group components not standalone, they are part of modules.
        We can lazy load modules in application.

        Lazy loading : The component/page is loaded only when the user visits that route

        Generate module in Angular with routing:
                ng g m moduleName --routing

62. Here we create ng g m admin --routing

63. Create file routing.module.ts : use to set up path/ route of the components inside the module.
    Create file module.ts : used to import common packages needed for components inside the module.
    In app.routes.ts,
            {
            path: 'dashboard',
            loadChildren: () => import('./dashboard/dashboard.module').then(m => m.DashboardModule)
            }
    And in admin.routes.ts,
             { path: '', component: Dashboard, title: 'Admin Dashboard' },
  
            { path: 'download-list', component: DownloadList, title: 'Download List' },
        
            { path: 'exercise-list', component: ExerciseList, title: 'Exercise List' },.....

64. Designed sidebar for the admin

65. Next we want to get all users list in admin panel

        So in usercontroller,
            getAllUserController > routes > postman

            we want only the list of users. We should remove the admin from it.
            So 
                const allUsers = await users.find({role:"user"})

66. In login.ts, redirect to admin panel if it is logged in by admin

67. Next Api call for this,
        In api.ts, 
                    getAllUserAPI() {  return this.http.get(`${this.server_Url}/api/all-users`, this.appendToken())
  }

68. In users-list.ts,
            allUsers: any = []

            constructor(private api:Api){}

            ngOnInit(){
                this.getAllUsers()
            }

            getAllUsers(){
                this.api.getAllUserAPI().subscribe((res:any)=>{
                this.allUsers = res
                console.log(this.allUsers);
                
                })
            }

69. Designed users-list.html

70. Next set up download-exercises

    downloadExercisesController > router > postman > api.ts > download-list.ts > download-list.html

71. Similarly exercises-list also.

72. Just designed a sample dashboard.

73. Next manage-exercise

        exercise model is there, in exerciseController, addExerciseController is created.
        then router, postman,routes, api,.ts file.


        <!-- hollow body hold images link -->
        https://insyncphysio.com/wp-content/uploads/2018/11/14-Lying_Whole_Body_Stretch.51161747_std-copy.jpg
        https://www.soletreadmills.com/cdn/shop/articles/A_man_showing_proper_form_for_hollow_hold.png?v=1747758377&width=2048

74. updated api.ts, appendtoken()
                
                appendToken() {
                let headers = new HttpHeaders();
                const token = sessionStorage.getItem('token');
                
                // Log this to your browser console
                console.log("Token from Storage:", token); 

                if (token) {
                    headers = headers.append("Authorization", `Bearer ${token}`);
                } else {
                    console.error("No token found in sessionStorage!");
                }

                return { headers };
                }

        updated addExerciseController        

        exports.addExerciseController = async (req, res) => {
    console.log("inside addExerciseController");
    
    // 1. Ensure 'id' is extracted from req.body
    const { name, force, level, mechanic, equipment, primaryMuscles, secondaryMuscles, instructions, category, images, id } = req.body;

    try {
        const existingExercise = await exercises.findOne({ name });
        if (existingExercise) {
            res.status(406).json({ message: "Exercise already exists" });
        } else {
            // 2. Pass the 'id' to the new model instance
            const newExercise = new exercises({
                name, force, level, mechanic, equipment, primaryMuscles, secondaryMuscles, instructions, category, images, id
            });
            await newExercise.save();
            res.status(200).json(newExercise);
        }
    } catch (err) {
        console.log("Error details:", err);
        res.status(401).json(err);
    }
}

then set manage-exercise.ts

75. What we accomplished:
            Authorization: Fixed the 401 error by correctly attaching the JWT token to the request headers.

            Validation: Identified that the database required a unique id string.

            Data Formatting: Transformed raw form strings (muscles and instructions) into arrays that match your MongoDB schema.

            Uniqueness: Solved the { id: null } conflict by generating unique slugs for every new entry.

76. Made improvements for exercises.html, exercises.ts, exercises.css, exercise-list.html,exercise-list.ts, 

        1. Data Integrity & "Duplicate Key" Fix
        Initial: Your page was crashing with a MongoDB id: null error because the unique index wasn't being satisfied.

        Improvement: We added a unique ID generator (Slug Logic) in the frontend that converts the exercise name (e.g., "Push Up") into a database-friendly format ("Push_Up"). This ensures every new exercise you add actually saves correctly.

        2. Modern Filtering System
        Initial: Basic dropdowns.

        Improvement: We restructured the sidebar with Glassmorphism (semi-transparent backgrounds and blurs). We also automated the filter arrays using Set, so your "Category" or "Equipment" filters update themselves automatically whenever you add a new exercise to the database.

        3. Responsive Card Architecture
        Initial: Standard cards with flat images.

        Improvement: * Dynamic Overlays: Added a bottom-heavy gradient over images to make the white text readable regardless of the image color.

        Interactive Motion: Added a group-hover:scale-105 effect. When you hover over an exercise, the image subtly zooms, making the page feel "alive."

        Grayscale Transition: The images stay slightly desaturated until hovered, which keeps the UI looking clean and professional.

        4. The "Best Method" Pagination
        Initial: Traditional text-based pagination that looked like a standard website.

        Improvement:

        Pill UI: We turned the pagination into a floating "Pill" bar with a blurred background.

        State Separation: We solved the "color collision" by making inactive pages a soft gray, the active page a solid orange, and the hover state an orange text glow.

        Smart Scrolling: We added window.scrollTo logic so that clicking "Next" takes the user back to the top of the grid rather than leaving them at the bottom of the screen.

        5. Code Efficiency
        Initial: Manual array slicing and basic filter logic.

        Improvement: We integrated ngx-pagination for the heavy lifting but completely customized the CSS. This gives you the performance of a library with the unique look of a custom-built app.

77. We have to switch some designs from old to modern look like what we had just changed now.

78. Design for manage-exercises has done, routerlinks has applied.Next we want to set up edit exercise. So for this, we are using 
    withCompoundInputBinding.

79. Does request-list, dashboard contents, contact us, feedback related contents etc.

80. Update dashboard by introducing highcharts for bar chart.

81. Used forkJoin for using multiple api usage.

82. Implementing Route guarding.
         Angular route guards are interfaces or functions that the Angular router checks during navigation to control whether a user can navigate to or away from a particular route. They are primarily used for implementing authentication, authorization, and data integrity checks
        types of route guarding:
                canActivate: The most common guard, it determines if a route can be activated (i.e., accessed). It's widely used to ensure a user is authenticated or has the necessary roles before entering a page (e.g., preventing access to an admin dashboard if the user is not an admin).

                ng g g guards/auth

                we are guarding for authorized pages, view exercise, profile, save exercise

                dependency injection another method: const variablename = inject(dependent-class)

                In auth-guard.ts,
                
                    const router = inject(Router);
                    if(sessionStorage.getItem("token"))
                    {
                    // authorized user
                    return true;
                    }else{
                    // not authorized so redirect to login page
                    alert("Please login to access this page.");
                    router.navigateByUrl('/login');
                    return false;
                    } 

    In app.routes.ts, applied to profile,admin,view exercise and saved exercise.
    canActivate: [authGuard]