import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, RouterOutlet } from '@angular/router';
import { Login } from './login/login';
import { Header } from './header/header';
import { Home } from './home/home';
import { About } from './about/about';
import { User } from './user/user';
import { NoPage } from './no-page/no-page';
import {
  FormsModule,
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators,
} from '@angular/forms';
import { MatSlideToggleModule } from '@angular/material/slide-toggle'; // Add this
import { MatSliderModule } from '@angular/material/slider';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { Child } from './child/child';
import { UserDetails } from './user-details/user-details';
import { ChildComponent } from './child-component/child-component';
import { UsdInrPipe } from './pipes/usd-inr-pipe';
import { RedEl } from './red-el';
import { Footer } from './footer/footer';
import { Userdata } from './services/userdata';

interface dataType {
  name: string;
  id: number;
  nigerian: boolean;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    Login,
    Header,
    Home,
    About,
    User,
    NoPage,
    MatSlideToggleModule,
    MatSliderModule,
    MatButtonModule,
    MatDividerModule,
    MatIconModule,
    Child,
    UserDetails,
    ChildComponent,
    UsdInrPipe,
    ReactiveFormsModule,
    RedEl,
    RouterModule, // Required for routing
    RouterOutlet,
    Footer,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  // protected title = 'Code Step by Step';
  // name = 'Ojiya Treasure';
  data = 100;
  data2 = 200;

  testNumber: number = 20;
  testNumber2: number = 30;

  testString: string = 'String';
  testBoolean: boolean = true;

  testData: number | string | boolean = 300;
  testData2: any;

  dataTest() {
    // this.testNumber = "Hello World"; // This will cause a type error if strict mode is enabled
    this.testNumber = 50; // This is allowed since testNumber is of type number
    this.testData2 = 'Hello World'; // This is allowed since testData is of type any
    this.testData2 = [1, 'Treasure', false]; // This is allowed since testData2 is of type any
  }

  sum(a: number, b: number) {
    console.log(a + b);
  }

  getData() {
    alert('Button Clicked!');
    this.callBacks();
  }

  callBacks() {
    console.log('Callback Initiated!');
  }

  callEvents(val: string) {
    // console.warn('Call Event Initiated!');
    console.warn(val);
  }

  // display value
  displayValue = '';
  // }input value
  getValue(val: string) {
    console.warn(val);
    this.displayValue = val;
  }

  // Counter
  count = 0;
  counter(type: string) {
    // this.count++;
    type === 'plus' ? this.count++ : this.count--;
  }

  // Property Binding
  title = 'Property Binding';
  name2 = 'Ojiya Treasure';
  disable = false;

  // If-Else
  titleCondition = 'If-Else Condition';
  show = true;

  // Multiple Condition or Else If
  conditionMultiple = 'Multiple Condition or Else If';
  // color = 'red';
  color = 'green';
  // color = 'blue';

  // Switch Case
  titleSwitch = 'Switch Case';
  // switchCase = 'red';
  switchCase = 'green';
  // switchCase= 'blue';

  // For Loop
  titleLoop = 'Loop Angular';
  users = ['Anil', 'Sunil', 'Ajay', 'Ravi', 'Ramesh', 'Suresh'];
  userDetails = [
    { name: 'Anil', email: 'anil@gmail.com', phone: '9064739929' },
    { name: 'Sunil', email: 'sunil@gmail.com', phone: '9064739923' },
    { name: 'Ajay', email: 'ajay@gmail.com', phone: '9064739912' },
    { name: 'Ravi', email: 'ravi@gmail.com', phone: '9064739978' },
    { name: 'Ramesh', email: 'ramesh@gmail.com', phone: '9064739943' },
    { name: 'Suresh', email: 'suresh@gmail.com', phone: '9064739966' },
  ];

  // Nested Loop
  titleNestedLoop = 'Nested Loop Angular';
  userData = [
    {
      name: 'Anil',
      email: 'anil@gmail.com',
      phone: '09064739929',
      account: ['Facebook', 'Gmail', 'LinkedIn'],
    },
    {
      name: 'Sunil',
      email: 'sunil@gmail.com',
      phone: '09064739923',
      account: ['Youtube', 'Yahoo', 'LinkedIn'],
    },
    {
      name: 'Ajay',
      email: 'ajay@gmail.com',
      phone: '09064739912',
      account: ['Yahoo', 'Instagram', 'LinkedIn'],
    },
    {
      name: 'Ravi',
      email: 'ravi@gmail.com',
      phone: '09064739978',
      account: ['Youtube', 'Gmail', 'Threads'],
    },
    {
      name: 'Ramesh',
      email: 'ramesh@gmail.com',
      phone: '09064739943',
      account: ['Facebook', 'Gmail', 'Twitter'],
    },
    {
      name: 'Suresh',
      email: 'suresh@gmail.com',
      phone: '09064739966',
      account: ['Twitter', 'Gmail', 'LinkedIn'],
    },
  ];

  // Style Binding
  titleStyleBonding = 'Style Binding';
  colorStyle = 'blue';
  bgColor = 'yellow';
  updateColor() {
    this.colorStyle = 'purple';
    this.bgColor = 'lime';
  }

  // Header
  titleHeader = 'Header Component';
  headerData = 'Header Data';

  // Forms Angular
  formData: any = {};
  getForm(data: FormsModule) {
    console.log(data);
    this.formData = data;
  }

  // Toggle HTML
  titleToggle = 'Toggle HTML';
  display = true;

  toggle() {
    this.display = !this.display;
  }

  // Material UI
  titleMaterial = 'Material UI';
  // isToggleOn = false;

  // Todo List
  titleTodo = 'Todo List';
  list: any[] = [];
  addTask(item: string) {
    this.list.push({ id: this.list.length, name: item });
    console.log(this.list);
  }

  removeTask(id: number) {
    console.log(id);

    this.list = this.list.filter((item) => item.id !== id);
  }

  // Send Data From Parent to Child Component
  titleSendData = 'Send Data Parent to Child Component';
  dataSend = 10;
  updateData() {
    this.dataSend = Math.floor(Math.random() * 100);
  }

  // Resuable Data
  titleReusable = 'Reusable Data';
  userDetailsData = [
    { name: 'Ojiya Treasure', email: 'Y8u4o@example.com', phone: '9064739929' },
    {
      name: 'Ajay',
      email: 'ajay@gmail.com',
      phone: '09064739912',
    },
    {
      name: 'Ravi',
      email: 'ravi@gmail.com',
      phone: '09064739978',
    },
    {
      name: 'Ramesh',
      email: 'ramesh@gmail.com',
      phone: '09064739943',
    },
    {
      name: 'Suresh',
      email: 'suresh@gmail.com',
      phone: '09064739966',
    },
  ];

  // Sending Child to Parent Component
  titleSendChild = 'Send Data Child to Parent Component';
  childData = 'x';
  updateChildData(data: string) {
    this.childData = data;
    console.log(data);
  }

  // Two Way Binding
  titleTwoWay = 'Two Way Binding';
  twoWayData: any;

  // Template Refrence Variable
  titleTemplate = 'Template Reference Variable';

  getRef(items: HTMLInputElement) {
    console.log(items);
  }

  // Typescript in Angular
  titleTypescript = 'Typescript in Angular';
  typescriptData: number = 100;
  obj: { name: string; phn: number } = { name: 'string', phn: 123 };
  arr: number[] = [20, 30, 40];

  dataTypescript(item: string) {
    // this.typescriptData="Hello World"; // This will cause a type error if strict mode is enabled
    // this.typescriptData = 50; // This is allowed since typescriptData is of type number
    this.obj = { name: 'Ojiya Treasure', phn: 9064739929 };
    this.arr = [4, 5, 9];
    return item;
  }

  itemTypescript() {
    /**
     * Calls the dataTypescript method with a string argument.
     * The method accepts only a string as per its signature.
     */
    // this.dataTypescript(200); // This will cause a type error because the method expects a string
    this.dataTypescript('hi'); // This call is valid since 'hi' is a string
  }

  // Pipes
  titlePipes = 'Pipes in Angular';
  today = Date();

  capString(item: string) {
    return item.toUpperCase();
  }

  // Advanced Pipes
  titleAdvancedPipes = 'Advanced Pipes in Angular';
  userPipes = { name: 'Ojiya Treasure', age: 30 };

  // Custom Pipes(created in src/app/pipes/usd-inr-pipe.ts)
  titleCustomPipes = 'Custom Pipes in Angular';

  // Forms
  // Template driven form(html)
  // check html file for form implementation
  loginUser(item: any) {
    console.log(item);
  }

  // Reactive form
  // check this .ts file for form implementation
  loginReactiveForm = new FormGroup({
    formName: new FormControl('', [
      Validators.required,
      Validators.pattern('[a-zA-Z] *$'),
    ]),
    formPassword: new FormControl('', [
      Validators.required,
      Validators.minLength(5),
    ]),
  });

  onSubmit() {
    console.log(this.loginReactiveForm);
    console.log(this.loginReactiveForm.value);
  }

  get formName() {
    return this.loginReactiveForm.get('formName');
  }
  get formPassword() {
    return this.loginReactiveForm.get('formPassword');
  }

  // Basic Routing
  titleRouting = 'Basic Routing';

  // Service in Angular
  titleService: string = 'Service in Angular';
  memberData = [
    { nameUser: 'Peter', email: 'peter@gmail.com' },
    { nameUser: 'Zino', email: 'zino@gmail.com' },
    { nameUser: 'Levi', email: 'levi@gmail.com' },
    { nameUser: 'Matthew', email: 'matthew@gmail.com' },
  ];

  persons: any[]; // Initialize as array (better than `any`)
  clients: any;

  constructor(private userDataService: Userdata, private userLog: Userdata) {
    this.persons = this.userDataService.users(); // Assign data
    console.log(this.persons); // Verify data structure

    this.userLog.clienteles().subscribe((info) => {
      console.log(info);
      this.clients = info;
    });
  }

  // API, Service, Form in Angular
  titleServiceForm = 'Post API Call in Angular';
  getFormData(formUsers: any) {
    console.log(formUsers);
    this.userLog.saveUser(formUsers).subscribe((result) => {
      console.log(result);
      alert('User saved successfully!');
    });

    // this.http.saveUser(formUsers).subscribe({
    //   next: (response) => {
    //     console.log(response);
    //     alert('User saved successfully!');
    //   },
    //   error: (error) => {
    //     console.error('Error saving user:', error);
    //     alert('Failed to save user.');
    //   },
    //   complete: () => {
    //     // Optional completion handler
    //     console.log('Request completed');
    //   },
    // });
  }

  // Model Angular(check top of the code for interface model)
  titleModel = 'Model Angular';
  modelData() {
    const input: dataType = { name: 'Treasure', id: 10, nigerian: true };
    return input;
  }
}
