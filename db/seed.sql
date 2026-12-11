INSERT OR REPLACE INTO menus (id, name, tag, price_per_person, min_guests, duration_hours, summary_json, mobile_summary_json, sections_json, sort_order) VALUES
(
  'coffee-break',
  'Coffee break',
  'DA TARDE · PREMIUM',
  48,
  30,
  2,
  '["Café, chocolate quente e 2 sucos naturais","Quiche, croissant, pão de queijo e mais","Brownie, bolos e tortinha de limão"]',
  '["Café, chocolate quente e 2 sucos naturais","Salgados finos · bolos e brownie"]',
  '[{"title":"BEBIDAS","items":["Café","Leite","Chocolate quente","Água saborizada: limão com hortelã e laranja com morango","2 sucos naturais","Refrigerante"]},{"title":"SALGADOS","items":["Mini quiche","Mini croissant","Torta salgada de frango","Sanduíche natural","Pão de queijo","Pão delícia","Pastinha com torrada"]},{"title":"DOCES","items":["Mini brownie","Bolo de milho","Bolo de cenoura","Tortinha de limão"]},{"title":"FRUTAS","items":["Frutas cortadas"]}]',
  1
),
(
  'coquetel',
  'Coquetel',
  'PARA RECEBER EM PÉ',
  50,
  40,
  3,
  '["4 tipos de salgados quentes","3 tipos de canapés ou folhados","Tábua de frios e patês · bebida e sobremesa a combinar"]',
  '["4 salgados quentes · 3 canapés ou folhados","Tábua de frios e patês"]',
  '[{"title":"SALGADOS","items":["4 tipos de salgados quentes","3 tipos de canapés ou folhados","Tábua de frios e patês"]},{"title":"SOBREMESA","items":["A combinar"]},{"title":"BEBIDAS","items":["A combinar"]}]',
  2
),
(
  'massas',
  'Massas',
  'ALMOÇO OU JANTAR',
  55,
  40,
  4,
  '["Penne, espaguete e uma massa recheada","Molhos sugo, branco, bolonhesa e frango","Salada e pão · sobremesa e bebida a combinar"]',
  '["Penne, espaguete e uma massa recheada","4 molhos · salada · pão"]',
  '[{"title":"MASSAS","items":["Penne","Espaguete","Uma massa recheada"]},{"title":"MOLHOS","items":["Sugo","Branco","Bolonhesa","Frango"]},{"title":"ACOMPANHA","items":["Salada","Pão"]},{"title":"SOBREMESA","items":["A combinar"]},{"title":"BEBIDAS","items":["A combinar"]}]',
  3
),
(
  'feijoada',
  'Feijoada',
  'COMPLETA, À MESA',
  60,
  40,
  4,
  '["Feijoada completa e arroz branco","Couve, farofa, vinagrete, torresmo e laranja","Sobremesa e bebida a combinar"]',
  '["Feijoada completa e arroz branco","Couve, farofa, torresmo e laranja"]',
  '[{"title":"À MESA","items":["Feijoada completa","Arroz branco","Couve","Farofa","Vinagrete","Torresmo","Laranja"]},{"title":"SOBREMESA","items":["A combinar"]},{"title":"BEBIDAS","items":["A combinar"]}]',
  4
),
(
  'churrasco',
  'Churrasco',
  'NA BRASA',
  65,
  50,
  4,
  '["Boi, frango, linguiça e suíno","Arroz branco, farofa, vinagrete, mandioca e 2 saladas","Sobremesa e bebida a combinar"]',
  '["Boi, frango, linguiça e suíno","Arroz branco, farofa e mandioca"]',
  '[{"title":"CARNES","items":["Boi","Frango","Linguiça","Suíno"]},{"title":"GUARNIÇÕES","items":["Arroz branco","Farofa","Vinagrete","Mandioca","2 saladas"]},{"title":"SOBREMESA","items":["A combinar"]},{"title":"BEBIDAS","items":["A combinar"]}]',
  5
),
(
  'jantar',
  'Jantar',
  'COMPLETO',
  80,
  50,
  4,
  '["Entrada (1 opção) · duas proteínas","Arroz branco, 1 guarnição e salada","Sobremesa e bebida a combinar"]',
  '["Entrada · duas proteínas","Arroz branco, 1 guarnição e salada"]',
  '[{"title":"ENTRADA","items":["1 opção"]},{"title":"PRINCIPAIS","items":["Duas proteínas"]},{"title":"ACOMPANHA","items":["Arroz branco","1 guarnição (a definir)","Salada"]},{"title":"SOBREMESA","items":["A combinar"]},{"title":"BEBIDAS","items":["A combinar"]}]',
  6
);

INSERT OR REPLACE INTO locations (id, name, fee, sort_order) VALUES
('sao-luis', 'São Luís', 0, 1),
('ribamar', 'São José de Ribamar', 150, 2),
('paco-do-lumiar', 'Paço do Lumiar', 150, 3),
('bacabeira', 'Bacabeira', 350, 4),
('rosario', 'Rosário', 350, 5),
('santa-rita', 'Santa Rita', 350, 6),
('itapecuru-mirim', 'Itapecuru-Mirim', 550, 7);

INSERT OR IGNORE INTO blocked_dates (event_date, reason) VALUES
('2027-03-06', 'Agenda fechada'),
('2027-03-07', 'Agenda fechada'),
('2027-03-13', 'Agenda fechada'),
('2027-03-20', 'Agenda fechada'),
('2027-03-27', 'Agenda fechada'),
('2027-04-03', 'Agenda fechada'),
('2027-04-10', 'Agenda fechada'),
('2027-04-17', 'Agenda fechada'),
('2027-04-24', 'Agenda fechada'),
('2027-05-01', 'Agenda fechada'),
('2027-05-08', 'Agenda fechada'),
('2027-05-15', 'Agenda fechada');
