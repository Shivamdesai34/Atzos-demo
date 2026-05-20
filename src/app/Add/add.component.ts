import {Component, OnInit, signal} from "@angular/core";
import {Ires_demousers} from "../app_model";
import {
    FormBuilder,
    FormControl,
    FormGroup,
    FormGroupDirective,
    NgForm,
    ReactiveFormsModule,
    Validators
} from "@angular/forms";
import {AppService} from "../globals/app.service";
import {ColDef} from "ag-grid-community";
import {MatDialog, MatDialogModule} from "@angular/material/dialog";
import {RouterOutlet} from "@angular/router";
import {AgGridAngular} from "ag-grid-angular";
import {MatFormFieldModule} from "@angular/material/form-field";
import {MatInput, MatInputModule} from "@angular/material/input";
import {MatButton} from "@angular/material/button";
import {ErrorStateMatcher} from "@angular/material/core";


export class MyErrorStateMatcher implements ErrorStateMatcher {
    isErrorState(control: FormControl | null, form: FormGroupDirective | NgForm | null): boolean {
        const isSubmitted = form && form.submitted;
        return !!(control && control.invalid && (control.dirty || control.touched || isSubmitted));
    }
}

@Component({
    selector: 'app-root',
    imports: [ MatFormFieldModule, MatInputModule, MatInput, MatDialogModule,
        ReactiveFormsModule, MatButton],
    templateUrl: './add.component.html',
    styleUrl: './add.component.scss'
})

export class AddComponent implements OnInit {
    protected readonly title = signal('testatzos');

    demo_users: Ires_demousers[] = []
    public rowSelection: 'single' | 'multiple' = 'single';

    public gridOptions_details: any;

    private gridApi: any

    Demoform!: FormGroup;

    selected_users= {} as Ires_demousers

    matcher = new MyErrorStateMatcher();


    constructor(private appservice:AppService,private fb: FormBuilder,private dialog: MatDialog) {
    }

    ngOnInit() {


        this.demo_atzos()

        this.Createform()

    }

    Createform(){
        this.Demoform = this.fb.group({
            id:[0],
            name: ['', Validators.required],
            email: ['',  [Validators.required, Validators.email]],
            mobile: ['', [Validators.required,Validators.pattern("^[0-9]{10}$") ]],

            address: ['', Validators.required]

            // payment_type_outside: ['', Validators.required],
        });
    }
    demo_atzos() {


        this.appservice.Getusers("https://67e0d94c58cc6bf78523245f.mockapi.io/api/v1/users").subscribe((res: any) => {
            this.demo_users = res
            console.log('resss',res)
        })

    }

    onSelectionChanged_subject(event:any){

        let seleted_row = this.gridApi.getSelectedRows();

        this.selected_users = seleted_row[0];

        this.Demoform.patchValue(seleted_row[0])

    }

    onGridReady_subject_selected(params:any){
        this.gridApi = params.api;

    }

    defaultColDef: ColDef = {
        width: 200,
        editable: true,
    };

    user_details = [
        {
            headerName: '',
            checkboxSelection: true,
            width: 50
        },
        {headerName: 'Id', field: 'id', resizable: true, filter: true,},

        {
            headerName: 'Name', field: 'name', resizable: true,
            filter: true, minWidth: 550
        },
        {headerName: 'Email', field: 'email', resizable: true, filter: true,},
        {headerName: 'Mobile', field: 'mobile', resizable: true, filter: true,},

        {headerName: 'Address', field: 'address', resizable: true, filter: true,},

        {headerName: 'Address', field: 'createdAt', resizable: true, filter: true,},

    ];

    Create_user() {

        let jsonin = {

            name: this.Demoform.controls['name'].value,
            email: this.Demoform.controls['email'].value,
            mobile: this.Demoform.controls['mobile'].value,
            address: this.Demoform.controls['address'].value,

        };

        this.appservice
            .CreateUser(
                "https://67e0d94c58cc6bf78523245f.mockapi.io/api/v1/users",
                jsonin
            )
            .subscribe((res: any) => {

                console.log('created', res);

                this.demo_atzos();
                alert("Created successfully");


                this.Demoform.reset();

            });

    }

    Update_user() {

        let id = this.selected_users.id;

        console.log(id)

        let jsonin = this.Demoform.value;

        this.appservice
            .UpdateUser(
                `https://67e0d94c58cc6bf78523245f.mockapi.io/api/v1/users/${id}`,
                jsonin
            )
            .subscribe((res: any) => {

                console.log('updated', res);
                alert("Updated successfully");


                this.demo_atzos();

            });

    }

    Delete_user() {

        let id = this.selected_users.id;

        this.appservice
            .DeleteUser(
                `https://67e0d94c58cc6bf78523245f.mockapi.io/api/v1/users/${id}`
            )
            .subscribe((res: any) => {
                console.log('deleted');

                alert("Deleted successfully");

                this.demo_atzos();

            });

    }

    openDialog(){
        // const dialogRef = this.dialog.open(YourFormComponent, {
        //     width: '400px',
        //     data: { /* optional data */ }
        // });
    }
}
