import { Component, OnInit } from '@angular/core';
import { Villain } from '../villain';
import { VillainService } from '../villain.service';
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-villains',
  templateUrl: './villains.component.html',
  styleUrl: './villains.component.css'
})
export class VillainsComponent  implements OnInit {

  villains: Villain[] = [];
  selectedVillain?: Villain;
  villainForm!: FormGroup;

  constructor(private villainService: VillainService, private fb: FormBuilder) {
    this.createForm();
   }

  ngOnInit(): void {
    this.getVillains();
  }

  createForm(): void {
    this.villainForm = this.fb.group({
      name: '',
      superpower: ''
    });
  } 

  getVillains(): void {
    this.villainService.getVillains()
      .subscribe(villains => this.villains = villains);
  }

  add(): void {
    const name = this.villainForm.get('name')?.value.trim();
    const superpower = this.villainForm.get('superpower')?.value.trim();
    if (!name || !superpower) { return; }
    this.villainService.addVillain({ name, superpower } as Villain)
      .subscribe(villain => {
        this.villains.push(villain);
        this.villainForm.reset();
      });
  }

  delete(villain: Villain): void {
    this.villains = this.villains.filter(v => v !== villain);
    this.villainService.deleteVillain(villain.id).subscribe();
  }

  update(): void {
    if (this.selectedVillain) {
      this.selectedVillain.name = this.villainForm.get('name')?.value.trim();
      this.selectedVillain.superpower = this.villainForm.get('superpower')?.value.trim();
      this.villainService.updateVillain(this.selectedVillain).subscribe(() => {
        console.log('Villain updated');
        this.getVillains();
      });
    }
  }

  onSelect(villain: Villain): void {
    this.selectedVillain = villain;
    this.villainForm.patchValue({
      name: villain.name,
      superpower: villain.superpower
    });
  }

}
