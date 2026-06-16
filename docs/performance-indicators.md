## 5. Indicadores de desempenho

_Apresente aqui os principais indicadores de desempenho e algumas metas para o processo. Atenção: as informações necessárias para gerar os indicadores devem estar contempladas no modelo relacional. Defina no mínimo 3 indicadores de desempenho._

_Usar o seguinte modelo:_

| **Indicador** | **Objetivos** | **Descrição** | **Fonte de dados** | **Fórmula de cálculo** |
| ---           | ---           | ---           | ---             | ---             |
| Taxa de ocupação de salas | Avaliar a eficiência do uso dos espaços de coworking | Percentual de horas em que as salas estão reservadas em relação ao total de horas disponíveis no período | Tabela Reserva, Tabela Sala | (hora_fim - hora_inicio) / total de horas disponíveis da sala no período) * 100 |
| Taxa de Cancelamento de Reservas | Monitorar a desistência dos usuários e implementar melhorias nas políticas de agendamento | Mede a porcentagem de reservas que foram canceladas em relação ao total de agendamentos criados no sistema | Tabela Reserva | (número de reservas com status = 'Cancelado' / número total de registros na tabela Reserva) * 100 |
| Faturamento Médio por Tipo de Sala | Identificar quais categorias de salas são mais lucrativas | Calcula o valor médio faturado agrupado para cada tipo de sala | Tabela Sala, Tabela Reserva | soma do valor_total das reservas daquele tipo de sala / número total de salas existentes daquele tipo |

_Obs.: todas as informações para gerar os indicadores devem estar no modelo relacional._
