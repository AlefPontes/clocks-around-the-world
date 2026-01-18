import json
import os

def generateJSON(zoneArchive = 'zone.tab'):
    if not os.path.exists(zoneArchive):
        print(f"Erro: O arquivo {zoneArchive} não foi encontrado!")
        return

    regions = {}

    with open(zoneArchive, 'r', encoding='utf-8') as f:
        for line in f:
            if line.startswith('#') or not line.strip():
                continue
            
            columns = line.split('\t')
            if len(columns) >= 3:
                completeZone = columns[2].strip() # Ex: America/Argentina/Cordoba
                
                if '/' in completeZone:
                    parts = completeZone.split('/')
                    continent = parts[0]

                    # Pega o último elemento (cidade) e limpa o nome
                    cidade_exibicao = parts[-1].replace('_', ' ')
                    
                    if continent not in regions:
                        regions[continent] = []
                    
                    regions[continent].append({
                        "nome": cidade_exibicao,
                        "zone": completeZone
                    })

    # Ordena as cidades por nome dentro de cada continente
    for continent in regions:
        regions[continent] = sorted(regions[continent], key=lambda x: x['nome'])

    with open('zonas.json', 'w', encoding='utf-8') as jp:
        json.dump(regions, jp, indent=2, ensure_ascii=False)
    
    print("Sucesso: zonas.json gerado com as cidades filtradas!")

if __name__ == "__main__":
    generateJSON()