// import { Component } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { ReactiveFormsModule, FormBuilder, Validators, FormArray } from '@angular/forms';
// import { OnInit } from '@angular/core';
// import { AssetTypeService } from '../../../../core/services/asset-type.service';
// import { AssetType } from '../../../../core/models/asset-type.model';
// @Component({
//   selector: 'app-add-inventory',
//   standalone: true,
//   imports: [CommonModule, ReactiveFormsModule],
//   templateUrl: './add-inventory.html',
//   styleUrl: './add-inventory.scss',
// })

// export class AddInventory {

//   inventoryForm!: ReturnType<FormBuilder['group']>;

//   constructor(private fb: FormBuilder) {

//     this.inventoryForm = this.fb.group({
//       locationName: ['', Validators.required],
//       city: ['', Validators.required],
//       mediaType: ['', Validators.required],
//       size: ['', Validators.required],
//       dailyTraffic: [null, [Validators.required, Validators.min(1)]],
//       pricePerWeek: [null, [Validators.required, Validators.min(1)]],
//       assets: this.fb.array([])
//     });

//   }

//   get assets(): FormArray {
//     return this.inventoryForm.get('assets') as FormArray;
//   }

//   submit(): void {
//     if (this.inventoryForm.invalid) {
//       this.inventoryForm.markAllAsTouched();
//       return;
//     }

//     console.log(this.inventoryForm.value);
//   }
// }
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AssetTypeService } from '../../../../core/services/asset-type.service';
import { AssetType } from '../../../../core/models/asset-type.model';
import {
  ReactiveFormsModule,
  FormBuilder,
  Validators,
  FormArray
} from '@angular/forms';



 @Component({
  selector: 'app-add-inventory',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-inventory.html',
  styleUrl: './add-inventory.scss',
})
export class AddInventory implements OnInit {

  inventoryForm: any;

constructor(
  private fb: FormBuilder,
  private assetTypeService: AssetTypeService
) {
  this.inventoryForm = this.fb.group({
    locationName: ['', Validators.required],
    city: ['', Validators.required],
    mediaType: ['', Validators.required],
    size: ['', Validators.required],
    dailyTraffic: ['', Validators.required],
    pricePerWeek: ['', Validators.required],
    assets: this.fb.array([])
  });
}
  ngOnInit(): void {
  this.assetTypeService.getAssetTypes().subscribe((types: AssetType[]) => {
  this.buildAssetControls(types);  });
}
private buildAssetControls(assetTypes: AssetType[]): void {

  console.log('Building controls...', assetTypes);

  assetTypes.forEach(type => {
    this.assets.push(
      this.fb.group({
        assetTypeId: [type.id],
        label: [type.label],
        isRequired: [type.isRequired],
        file: [
          null,
          type.isRequired ? Validators.required : []
        ]
      })
    );
  });

  console.log('Assets FormArray after build:', this.inventoryForm.value);
}
  // Getter for assets FormArray
  get assets(): FormArray {
    return this.inventoryForm.get('assets') as FormArray;
  }

  submit(): void {

    if (this.inventoryForm.invalid) {
      this.inventoryForm.markAllAsTouched();
      return;
    }

    console.log(this.inventoryForm.value);

  }
  onFileSelect(event: any, index: number): void {

  const file = event.target.files[0];

  if (!file) return;

  this.assets.at(index).get('file')?.setValue(file);
  this.assets.at(index).get('file')?.markAsTouched();
}
}