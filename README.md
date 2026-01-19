# 🌍 Clocks Around the World

Aplicação web que exibe o horário atual em diferentes países e fusos horários.

O projeto utiliza um **script em Python** para análise e processamento de dados oficiais da **IANA (Internet Assigned Numbers Authority)**, convertendo um arquivo `.tab` em um arquivo `.json` consumido pela aplicação frontend.

---

## 🧠 Visão geral da arquitetura

1. A IANA disponibiliza um arquivo `.tab` com informações de fusos horários presente no repositório
2. Um script Python realiza:
   - leitura do arquivo `.tab`
   - tratamento e organização dos dados
   - conversão para formato `.json`
3. O frontend consome esse `.json` para exibição dos horários

---

## 🚀 Funcionalidades

- Exibição de horários em diferentes fusos
- Dados baseados em fonte oficial (IANA)
- Separação entre processamento de dados e frontend
- Atualização dinâmica de horários

---

## 🛠️ Tecnologias utilizadas

### Backend / Processamento de dados

- Python
- Leitura e transformação de arquivos
- Geração de JSON a partir de dados estruturados

### Frontend

- HTML5
- CSS3
- JavaScript
- Manipulação de datas e timezones

---

## ▶️ Como executar

```bash
git clone https://github.com/AlefPontes/clocks-around-the-world
cd clocks-around-the-world
```

### 1️⃣ Gerar o arquivo JSON (Caso já não exista)

```bash
python3 dataAnalysis.py
```
