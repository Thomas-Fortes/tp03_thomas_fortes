import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Pollution, TYPES_POLLUTION } from '../../models/pollution.model';
import { PollutionService } from '../../services/pollution.service';

@Component({
  selector: 'app-pollution-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './pollution-list.html',
  styleUrl: './pollution-list.css'
})
export class PollutionListComponent implements OnInit {
  pollutions: Pollution[] = [];
  filteredPollutions: Pollution[] = [];
  typesPollution = TYPES_POLLUTION;
  
  searchTitre = '';
  searchType = '';
  searchLieu = '';

  constructor(private pollutionService: PollutionService) {}

  ngOnInit(): void {
    this.loadPollutions();
  }

  loadPollutions(): void {
    this.pollutionService.getPollutions().subscribe({
      next: (data) => {
        this.pollutions = data;
        this.applyFilters();
      },
      error: (error) => {
        console.error('Erreur lors du chargement:', error);
      }
    });
  }

  applyFilters(): void {
    this.filteredPollutions = this.pollutions.filter(pollution => {
      const matchTitre = pollution.titre.toLowerCase().includes(this.searchTitre.toLowerCase());
      const matchType = !this.searchType || pollution.type === this.searchType;
      const matchLieu = pollution.lieu.toLowerCase().includes(this.searchLieu.toLowerCase());
      return matchTitre && matchType && matchLieu;
    });
  }

  deletePollution(id: number | undefined): void {
    if (!id) return;
    
    if (confirm('Êtes-vous sûr de vouloir supprimer cette pollution ?')) {
      this.pollutionService.deletePollution(id).subscribe({
        next: () => {
          this.loadPollutions();
        },
        error: (error) => {
          console.error('Erreur lors de la suppression:', error);
        }
      });
    }
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });
  }
}