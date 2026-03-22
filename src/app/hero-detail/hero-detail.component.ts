import { Component, OnInit, Input } from '@angular/core';
import { Hero } from '../hero';
import { HeroService } from '../hero.service';  
import { ActivatedRoute } from '@angular/router';
import { Location } from '@angular/common';
import { Villain } from '../villain';
import { FormBuilder, FormGroup } from '@angular/forms';
import { VillainService } from '../villain.service';
import * as Highcharts from 'highcharts';

@Component({
  selector: 'app-hero-detail',
  templateUrl: './hero-detail.component.html',
  styleUrl: './hero-detail.component.css',
})

export class HeroDetailComponent implements OnInit {
  // hero: Hero | undefined;
  @Input() hero?: Hero;
  heroForm!: FormGroup;
  villains: Villain[] = [];
  powerComparisonResult: String = '';
  Highcharts: typeof Highcharts = Highcharts;
  chartOptions: Highcharts.Options = {
    chart: {
      type: 'bar',
      backgroundColor: '#f4f4f4'
    },
    title: {
      text: 'Power Level Comparison',
      style: {
        color: '#333',
        fontSize: '20px'
      }
    },
    xAxis: {
      categories: [],
      title: {
        text: 'Characters',
        style: {
          color: '#333',
          fontSize: '16px'
        }
      }
    },
    yAxis: {
      title: {
        text: 'Power Level'
      }
    },
    series: []
  };
  
  constructor(
    private route: ActivatedRoute,
    private heroService: HeroService,
    private location: Location,
    private fb: FormBuilder,
    private villainService: VillainService
  ) {
    this.createForm();
  }
  
  ngOnInit(): void {
    this.getHero();
    this.getVillains();
  }

  createForm(): void {
    this.heroForm = this.fb.group({
      name: '',
      nemesisId: ''
    });
  }

  getHero(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.heroService.getHero(id)
      .subscribe(hero => {
        this.hero = hero;
        this.heroForm.patchValue({
          name: hero.name,
          nemesisId: hero.nemesisId
        });
      });
  }

  getVillains(): void {
    this.villainService.getVillains().subscribe(
      villains => this.villains = villains
    );
  }

  goBack(): void {
    this.location.back();
  }

  save(): void {
    if (this.hero) {
      this.hero.name = this.heroForm.get('name')?.value.trim();
      this.hero.nemesisId = this.heroForm.get('nemesisId')?.value;
      this.heroService.updateHero(this.hero)
        .subscribe(() => this.goBack());
    }
  }

  assignNemesis(): void {
    if (this.hero) {
      const nemesisId = this.heroForm.get('nemesisId')?.value;
      this.heroService.assignNemesis(this.hero, nemesisId)
        .subscribe(() => this.goBack());
  }
}

comparePowerLevels(): void {
  if (this.hero) {
    this.heroService.comparePowerLevels(this.hero)
      .subscribe(result => {this.powerComparisonResult = result;
        this.updateChart();
  });
  } 
}

updateChart(): void {
  if (this.hero && this.hero.nemesisId) {
    this.heroService.getNemesis(this.hero)
    .subscribe(nemesis => {
      this.chartOptions.xAxis = {
        categories: [this.hero?.name, nemesis.name].filter((name): name is string => name !== undefined)
      };
      this.chartOptions.series = [{
        name: 'Power Level',
        data: [this.hero?.powerLevel, nemesis.powerLevel]
      } as Highcharts.SeriesColumnOptions];
    });
  }
}
}
