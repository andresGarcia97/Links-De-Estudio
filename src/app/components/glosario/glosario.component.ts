import { KeyValuePipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, ElementRef, OnInit, ViewChild, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { LinkFuente } from 'src/app/models/linkFuente';
import { LinkReferencia } from 'src/app/models/linkReferencia';
import { Fuente, Item, Referencia } from 'src/app/models/models';
import { FilterPipe } from 'src/app/pipes/filter.pipe';
import { loadGlosarioContent } from './glosario.resolver';

@Component({
  selector: 'app-glosario',
  templateUrl: './glosario.component.html',
  standalone: true,
  imports: [
    FormsModule,
    KeyValuePipe,
    FilterPipe
  ],
})
export class GlosarioComponent implements OnInit {
  
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private http = inject(HttpClient);

  @ViewChild("inputSearch") inputSearch!: ElementRef<HTMLInputElement>;

  fuentes = new LinkFuente().fuentes;
  linkReferencia = new LinkReferencia();

  joinAllTemas: Item[] = this.route.snapshot.data['temas'] ?? [];
  private isLoadingTemas = false;

  search = '';

  onlyFuentes = this.convertFuentesToArray(this.fuentes);

  componentes = this.linkReferencia.components;

  onlyComponents = this.convertComponentsToArray(this.componentes);

  searchOnContent: Map<string, Referencia> = new Map<string, Referencia>();

  ngOnInit(): void {

    this.loadTemasInBackground();

    setTimeout(() => {
      this.inputSearch?.nativeElement?.focus();
    }, 350);
    
  }

  private showTotalItems (): void {
    console.info("%c Temas: " + this.joinAllTemas.length, "color:#000; font-size: 16px;background:#FFBA08; font-weight: bold;");
    console.info("%c Temas practicos: " + this.fuentes.size, "color:white; font-size: 16px;background:#1976d2; font-weight: bold;");

    const componentsWithDate = Array.from(this.componentes.values());

    //const temasWithOutRead = componentsWithDate.filter((ref: Referencia) => ref.dateRead === '');
    //console.table(temasWithOutRead.map(({ component, tittle }) => ({ component, tittle })));
    //console.info("%c Temas sin readDate: " + temasWithOutRead.length, "color:white; font-size: 16px;background:#dd0031; font-weight: bold;");

    //const temasWithOutUpdate = componentsWithDate.filter((ref: Referencia) => ref.dateUpdate === '');
    //console.table(temasWithOutUpdate.map(({ component, tittle }) => ({ component, tittle })));
    //console.info("%c Temas sin readUpadte: " + temasWithOutUpdate.length, "color:white; font-size: 16px;background:#dd0031; font-weight: bold;");

    function getYearlyStats(references: Referencia[], year: string) {
      const reads = references.filter(ref => ref.dateRead?.includes(year)).length;
      const updates = references.filter(ref => ref.dateUpdate?.includes(year) && !ref.dateRead?.includes(year)).length;
      return { year, reads, updates, total: (reads + updates) };
    }

    const years = ['2027','2026', '2025', '2024', '2023', '2022', '2021'];
    const stats = years.map(year => getYearlyStats(componentsWithDate, year));
    console.table(stats);
  }

  private loadTemasInBackground(): void {
    if (this.isLoadingTemas) {
      return;
    }

    this.isLoadingTemas = true;

    loadGlosarioContent(this.http).subscribe({
      next: (items: Item[]) => {
        this.joinAllTemas = items;
        this.isLoadingTemas = false;
        this.showTotalItems();

        if (this.search.trim()) {
          this.searchInsideContent();
        }
      },
      error: () => {
        this.isLoadingTemas = false;
      }
    });
  }

  private convertFuentesToArray(namesAndValues: Map<string, Fuente>): object[] {
    return [...namesAndValues.values()].map(value => ({
      titulo: value.titulo,
      referencia: value.referencia,
      componente: 'contenido practico'
    }));
  }

  private convertComponentsToArray(namesAndValues: Map<string, Referencia>): object[] {
    return [...namesAndValues].map(keyAndValue => ({
      titulo: keyAndValue[1].tittle,
      tittleShort: keyAndValue[1].tittleShort,
      componente: keyAndValue[1].component,
      key: keyAndValue[0]
    }));
  }

  public goToSection(component: string, item: string) {
    const urlSection = this.linkReferencia.routesAndSections.get(component);
    this.router.navigateByUrl(`/${urlSection}`, { state: { newItem: item } })
  }

  public searchInsideContent(): void {

    if (this.search.trim() === '') {
      this.searchOnContent.clear();
      return;
    }

    const matchingKeys = new Set<string>();

    // normalize('NFD') descompone letras acentuadas en letras base + acento (á → a + acento) y se elimina los acentos para comparar
    const normalizeToRegex = (search: string): string =>
      search
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[aeiou]/gi, (char) => {
          const base = char.toLowerCase();
          const accentedMap: Record<string, string> = {
            a: '[aáàäâãå]',
            e: '[eéèëê]',
            i: '[iíìïî]',
            o: '[oóòöôõ]',
            u: '[uúùüû]'
          };
          const pattern = accentedMap[base];
          return char === char.toUpperCase() ? pattern.toUpperCase() : pattern;
        });

    // \\b en ambos lados asegura que no sea una coincidencia parcial dentro de otra palabra, que solo coincida con palabras completas
    // 'i' es el modificador que hace que la búsqueda no distinga entre mayúsculas y minúsculas
    const normalizedSearch = normalizeToRegex(this.search);
    const searchRegex = new RegExp(`\\b${normalizedSearch}\\b`, 'i');

    this.joinAllTemas.filter(item => {
      const containsSearchTerm = item.content.some(contentItem => searchRegex.test(contentItem));
      if (containsSearchTerm) {
        matchingKeys.add(item.key);
      }
    });

    if (matchingKeys.size === 0) {
      this.searchOnContent.clear();
      return;
    }

    const filteredReferences = new Map<string, Referencia>();
    this.componentes.forEach((referencia, key) => {
      if (matchingKeys.has(key)) {
        filteredReferences.set(key, referencia);
      }
    });

    this.searchOnContent = filteredReferences;
  }

}
