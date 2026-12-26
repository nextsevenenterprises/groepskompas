{
// ---------- gegevens (uit tabblad Invoer en Instellingen) ----------
// [schooljaar, meting, vak, groep, aantal, niv1..niv5, gem VS, ref onder 1F, ref 1F, ref 2F/1S]
const DEMO=[["2020-2021","Midden","Begrijpend lezen",3,24,6,5,5,4,4,115.8,null,null,null],["2020-2021","Midden","Begrijpend lezen",4,28,7,6,6,5,4,129.6,null,null,null],["2020-2021","Midden","Begrijpend lezen",5,28,4,5,6,6,7,141.7,null,null,null],["2020-2021","Midden","Begrijpend lezen",6,27,6,5,6,5,5,161.8,10,10,7],["2020-2021","Midden","Begrijpend lezen",7,29,6,5,6,6,6,178.9,7,10,12],["2020-2021","Midden","Begrijpend lezen",8,23,6,4,4,5,4,192.5,3,8,12],["2020-2021","Midden","Rekenen-Wiskunde",3,24,6,5,5,4,4,147.4,null,null,null],["2020-2021","Midden","Rekenen-Wiskunde",4,28,7,5,6,5,5,169.4,null,null,null],["2020-2021","Midden","Rekenen-Wiskunde",5,28,5,5,5,6,7,182.1,null,null,null],["2020-2021","Midden","Rekenen-Wiskunde",6,27,8,6,6,4,3,206.9,10,14,3],["2020-2021","Midden","Rekenen-Wiskunde",7,29,6,6,6,6,5,227.9,7,16,6],["2020-2021","Midden","Rekenen-Wiskunde",8,23,7,6,5,2,3,247,4,12,7],["2020-2021","Midden","Spelling",3,24,6,5,5,4,4,137.7,null,null,null],["2020-2021","Midden","Spelling",4,28,7,7,6,4,4,150.8,null,null,null],["2020-2021","Midden","Spelling",5,28,3,4,5,7,9,158.8,null,null,null],["2020-2021","Midden","Spelling",6,27,6,6,5,5,5,179,9,10,8],["2020-2021","Midden","Spelling",7,29,7,6,6,5,5,191.1,9,10,10],["2020-2021","Midden","Spelling",8,23,6,6,5,3,3,205.5,4,7,12],["2020-2021","Midden","Technisch lezen (DMT)",3,24,6,5,5,4,4,106.6,null,null,null],["2020-2021","Midden","Technisch lezen (DMT)",4,28,6,6,6,5,5,123.5,null,null,null],["2020-2021","Midden","Technisch lezen (DMT)",5,28,3,4,4,7,10,136.7,null,null,null],["2020-2021","Midden","Technisch lezen (DMT)",6,27,6,5,5,6,5,159.3,null,null,null],["2020-2021","Midden","Technisch lezen (DMT)",7,29,7,7,7,4,4,177.3,null,null,null],["2020-2021","Midden","Technisch lezen (DMT)",8,23,5,5,4,5,4,197.1,null,null,null],["2020-2021","Eind","Begrijpend lezen",3,24,7,6,4,4,3,123,null,null,null],["2020-2021","Eind","Begrijpend lezen",4,28,8,7,5,4,4,138.9,null,null,null],["2020-2021","Eind","Begrijpend lezen",5,28,3,4,6,7,8,146.2,null,null,null],["2020-2021","Eind","Begrijpend lezen",6,27,7,6,5,5,4,169.9,8,10,9],["2020-2021","Eind","Begrijpend lezen",7,29,6,6,7,5,5,186.2,6,10,13],["2020-2021","Eind","Begrijpend lezen",8,null,null,null,null,null,null,null,null,null,null],["2020-2021","Eind","Rekenen-Wiskunde",3,24,7,6,4,4,3,156.7,null,null,null],["2020-2021","Eind","Rekenen-Wiskunde",4,28,8,6,5,5,4,179.1,null,null,null],["2020-2021","Eind","Rekenen-Wiskunde",5,28,4,4,5,7,8,189.1,null,null,null],["2020-2021","Eind","Rekenen-Wiskunde",6,27,7,6,5,5,4,217.7,8,15,4],["2020-2021","Eind","Rekenen-Wiskunde",7,29,7,6,7,5,4,237.8,6,15,8],["2020-2021","Eind","Rekenen-Wiskunde",8,null,null,null,null,null,null,null,null,null,null],["2020-2021","Eind","Spelling",3,24,7,6,4,4,3,145.9,null,null,null],["2020-2021","Eind","Spelling",4,28,8,6,5,5,4,156.2,null,null,null],["2020-2021","Eind","Spelling",5,28,4,5,6,6,7,165.8,null,null,null],["2020-2021","Eind","Spelling",6,27,7,6,6,4,4,185.4,8,10,9],["2020-2021","Eind","Spelling",7,29,8,7,5,5,4,196.9,7,10,12],["2020-2021","Eind","Spelling",8,null,null,null,null,null,null,null,null,null,null],["2020-2021","Eind","Technisch lezen (DMT)",3,24,7,6,4,4,3,115.7,null,null,null],["2020-2021","Eind","Technisch lezen (DMT)",4,28,8,7,6,4,3,132.7,null,null,null],["2020-2021","Eind","Technisch lezen (DMT)",5,28,4,5,5,6,8,144,null,null,null],["2020-2021","Eind","Technisch lezen (DMT)",6,27,7,6,5,5,4,168.8,null,null,null],["2020-2021","Eind","Technisch lezen (DMT)",7,29,6,6,7,5,5,184.6,null,null,null],["2020-2021","Eind","Technisch lezen (DMT)",8,null,null,null,null,null,null,null,null,null,null],["2021-2022","Midden","Begrijpend lezen",3,21,6,6,5,2,2,117.3,null,null,null],["2021-2022","Midden","Begrijpend lezen",4,23,7,6,4,3,3,131.8,null,null,null],["2021-2022","Midden","Begrijpend lezen",5,29,6,5,6,6,6,146.3,null,null,null],["2021-2022","Midden","Begrijpend lezen",6,28,3,4,6,7,8,155.7,12,11,5],["2021-2022","Midden","Begrijpend lezen",7,26,7,7,6,3,3,179.3,6,10,10],["2021-2022","Midden","Begrijpend lezen",8,30,8,7,6,4,5,194.9,4,9,17],["2021-2022","Midden","Rekenen-Wiskunde",3,21,6,4,4,4,3,149.7,null,null,null],["2021-2022","Midden","Rekenen-Wiskunde",4,23,6,6,5,3,3,169.2,null,null,null],["2021-2022","Midden","Rekenen-Wiskunde",5,29,7,6,6,5,5,188.4,null,null,null],["2021-2022","Midden","Rekenen-Wiskunde",6,28,5,5,5,6,7,202.4,11,15,2],["2021-2022","Midden","Rekenen-Wiskunde",7,26,6,5,5,5,5,227,6,14,6],["2021-2022","Midden","Rekenen-Wiskunde",8,30,7,6,6,6,5,246.6,4,16,10],["2021-2022","Midden","Spelling",3,21,4,4,5,4,4,137.1,null,null,null],["2021-2022","Midden","Spelling",4,23,4,4,5,5,5,149.9,null,null,null],["2021-2022","Midden","Spelling",5,29,9,8,4,4,4,167,null,null,null],["2021-2022","Midden","Spelling",6,28,4,5,5,6,8,172.7,11,11,6],["2021-2022","Midden","Spelling",7,26,6,5,5,5,5,194,7,8,11],["2021-2022","Midden","Spelling",8,30,8,5,5,6,6,206.1,4,9,17],["2021-2022","Midden","Technisch lezen (DMT)",3,21,5,4,4,4,4,106.7,null,null,null],["2021-2022","Midden","Technisch lezen (DMT)",4,23,5,6,4,4,4,124.9,null,null,null],["2021-2022","Midden","Technisch lezen (DMT)",5,29,7,6,7,5,4,143.5,null,null,null],["2021-2022","Midden","Technisch lezen (DMT)",6,28,3,3,4,8,10,153.1,null,null,null],["2021-2022","Midden","Technisch lezen (DMT)",7,26,5,5,5,6,5,177.2,null,null,null],["2021-2022","Midden","Technisch lezen (DMT)",8,30,8,7,6,5,4,197.3,null,null,null],["2021-2022","Eind","Begrijpend lezen",3,21,6,5,4,3,3,124.9,null,null,null],["2021-2022","Eind","Begrijpend lezen",4,23,6,5,5,4,3,138.3,null,null,null],["2021-2022","Eind","Begrijpend lezen",5,29,7,6,6,5,5,156.8,null,null,null],["2021-2022","Eind","Begrijpend lezen",6,28,4,5,6,6,7,163.1,11,10,7],["2021-2022","Eind","Begrijpend lezen",7,26,8,6,5,4,3,186.2,5,10,11],["2021-2022","Eind","Begrijpend lezen",8,null,null,null,null,null,null,null,null,null,null],["2021-2022","Eind","Rekenen-Wiskunde",3,21,7,5,4,3,2,159.5,null,null,null],["2021-2022","Eind","Rekenen-Wiskunde",4,23,7,5,4,4,3,177.5,null,null,null],["2021-2022","Eind","Rekenen-Wiskunde",5,29,8,7,5,5,4,197.3,null,null,null],["2021-2022","Eind","Rekenen-Wiskunde",6,28,3,4,6,7,8,210.8,10,15,3],["2021-2022","Eind","Rekenen-Wiskunde",7,26,7,6,5,4,4,238.7,5,14,7],["2021-2022","Eind","Rekenen-Wiskunde",8,null,null,null,null,null,null,null,null,null,null],["2021-2022","Eind","Spelling",3,21,5,5,4,4,3,144.2,null,null,null],["2021-2022","Eind","Spelling",4,23,5,5,5,4,4,159.6,null,null,null],["2021-2022","Eind","Spelling",5,29,8,7,5,5,4,170.6,null,null,null],["2021-2022","Eind","Spelling",6,28,3,4,5,7,9,179.5,10,11,7],["2021-2022","Eind","Spelling",7,26,7,6,5,4,4,200.5,5,9,12],["2021-2022","Eind","Spelling",8,null,null,null,null,null,null,null,null,null,null],["2021-2022","Eind","Technisch lezen (DMT)",3,21,6,5,4,3,3,116.9,null,null,null],["2021-2022","Eind","Technisch lezen (DMT)",4,23,6,5,5,4,3,134.8,null,null,null],["2021-2022","Eind","Technisch lezen (DMT)",5,29,9,7,6,4,3,153.8,null,null,null],["2021-2022","Eind","Technisch lezen (DMT)",6,28,3,4,5,7,9,164.1,null,null,null],["2021-2022","Eind","Technisch lezen (DMT)",7,26,6,6,5,5,4,189.3,null,null,null],["2021-2022","Eind","Technisch lezen (DMT)",8,null,null,null,null,null,null,null,null,null,null],["2022-2023","Midden","Begrijpend lezen",3,22,6,5,4,4,3,113.8,null,null,null],["2022-2023","Midden","Begrijpend lezen",4,22,6,6,5,3,2,134.6,null,null,null],["2022-2023","Midden","Begrijpend lezen",5,23,5,6,4,4,4,147.7,null,null,null],["2022-2023","Midden","Begrijpend lezen",6,28,8,7,6,4,3,162.4,11,10,7],["2022-2023","Midden","Begrijpend lezen",7,29,5,4,4,8,8,172.5,10,9,10],["2022-2023","Midden","Begrijpend lezen",8,26,8,6,5,4,3,196.2,3,8,15],["2022-2023","Midden","Rekenen-Wiskunde",3,22,6,6,4,3,3,148.3,null,null,null],["2022-2023","Midden","Rekenen-Wiskunde",4,22,6,4,4,4,4,170.4,null,null,null],["2022-2023","Midden","Rekenen-Wiskunde",5,23,5,4,4,5,5,188.3,null,null,null],["2022-2023","Midden","Rekenen-Wiskunde",6,28,6,5,6,6,5,209.1,9,15,4],["2022-2023","Midden","Rekenen-Wiskunde",7,29,4,4,4,8,9,222.5,8,16,5],["2022-2023","Midden","Rekenen-Wiskunde",8,26,7,6,5,4,4,250,4,13,9],["2022-2023","Midden","Spelling",3,22,4,4,4,5,5,134.3,null,null,null],["2022-2023","Midden","Spelling",4,22,7,5,5,3,2,151.9,null,null,null],["2022-2023","Midden","Spelling",5,23,7,7,5,2,2,167,null,null,null],["2022-2023","Midden","Spelling",6,28,7,6,6,5,4,179.8,9,10,9],["2022-2023","Midden","Spelling",7,29,4,3,4,8,10,186.1,9,11,9],["2022-2023","Midden","Spelling",8,26,7,5,5,5,4,206.3,3,8,15],["2022-2023","Midden","Technisch lezen (DMT)",3,22,6,5,5,3,3,107.4,null,null,null],["2022-2023","Midden","Technisch lezen (DMT)",4,22,6,4,4,4,4,126,null,null,null],["2022-2023","Midden","Technisch lezen (DMT)",5,23,6,6,5,4,2,145.2,null,null,null],["2022-2023","Midden","Technisch lezen (DMT)",6,28,6,7,5,5,5,162.5,null,null,null],["2022-2023","Midden","Technisch lezen (DMT)",7,29,5,5,6,6,7,174.6,null,null,null],["2022-2023","Midden","Technisch lezen (DMT)",8,26,7,6,6,4,3,198.4,null,null,null],["2022-2023","Eind","Begrijpend lezen",3,22,4,4,4,5,5,120.8,null,null,null],["2022-2023","Eind","Begrijpend lezen",4,22,6,5,4,4,3,139.7,null,null,null],["2022-2023","Eind","Begrijpend lezen",5,23,6,5,5,4,3,156,null,null,null],["2022-2023","Eind","Begrijpend lezen",6,28,7,6,6,5,4,169.9,9,10,9],["2022-2023","Eind","Begrijpend lezen",7,29,4,5,5,7,8,181.8,8,10,11],["2022-2023","Eind","Begrijpend lezen",8,null,null,null,null,null,null,null,null,null,null],["2022-2023","Eind","Rekenen-Wiskunde",3,22,5,5,5,4,3,156.2,null,null,null],["2022-2023","Eind","Rekenen-Wiskunde",4,22,7,5,4,3,3,179.7,null,null,null],["2022-2023","Eind","Rekenen-Wiskunde",5,23,5,5,5,4,4,199.4,null,null,null],["2022-2023","Eind","Rekenen-Wiskunde",6,28,7,6,6,5,4,219.9,8,15,5],["2022-2023","Eind","Rekenen-Wiskunde",7,29,4,5,5,7,8,232.8,7,15,7],["2022-2023","Eind","Rekenen-Wiskunde",8,null,null,null,null,null,null,null,null,null,null],["2022-2023","Eind","Spelling",3,22,5,5,4,4,4,143.5,null,null,null],["2022-2023","Eind","Spelling",4,22,6,5,4,4,3,160.8,null,null,null],["2022-2023","Eind","Spelling",5,23,7,6,4,3,3,171.2,null,null,null],["2022-2023","Eind","Spelling",6,28,8,7,5,4,4,187.9,8,10,10],["2022-2023","Eind","Spelling",7,29,3,4,5,7,10,193.2,8,11,10],["2022-2023","Eind","Spelling",8,null,null,null,null,null,null,null,null,null,null],["2022-2023","Eind","Technisch lezen (DMT)",3,22,5,5,4,4,4,114.8,null,null,null],["2022-2023","Eind","Technisch lezen (DMT)",4,22,7,5,4,3,3,137.6,null,null,null],["2022-2023","Eind","Technisch lezen (DMT)",5,23,7,5,4,4,3,153,null,null,null],["2022-2023","Eind","Technisch lezen (DMT)",6,28,7,6,6,5,4,170.8,null,null,null],["2022-2023","Eind","Technisch lezen (DMT)",7,29,4,5,5,7,8,183.1,null,null,null],["2022-2023","Eind","Technisch lezen (DMT)",8,null,null,null,null,null,null,null,null,null,null],["2023-2024","Midden","Begrijpend lezen",3,28,4,3,4,8,9,108.5,null,null,null],["2023-2024","Midden","Begrijpend lezen",4,22,6,6,4,3,3,132.2,null,null,null],["2023-2024","Midden","Begrijpend lezen",5,21,4,4,5,4,4,148.6,null,null,null],["2023-2024","Midden","Begrijpend lezen",6,24,8,6,4,3,3,163.1,8,9,7],["2023-2024","Midden","Begrijpend lezen",7,28,6,7,6,5,4,181.5,7,9,12],["2023-2024","Midden","Begrijpend lezen",8,28,4,5,5,6,8,191.8,5,9,14],["2023-2024","Midden","Rekenen-Wiskunde",3,28,4,5,6,6,7,144.2,null,null,null],["2023-2024","Midden","Rekenen-Wiskunde",4,22,5,6,5,3,3,169.7,null,null,null],["2023-2024","Midden","Rekenen-Wiskunde",5,21,5,5,4,4,3,191,null,null,null],["2023-2024","Midden","Rekenen-Wiskunde",6,24,7,6,5,3,3,210.8,8,12,4],["2023-2024","Midden","Rekenen-Wiskunde",7,28,7,7,6,4,4,230,7,15,6],["2023-2024","Midden","Rekenen-Wiskunde",8,28,5,5,5,6,7,244.5,5,16,7],["2023-2024","Midden","Spelling",3,28,5,4,4,7,8,130.4,null,null,null],["2023-2024","Midden","Spelling",4,22,4,4,5,4,5,149.2,null,null,null],["2023-2024","Midden","Spelling",5,21,6,6,5,2,2,169.3,null,null,null],["2023-2024","Midden","Spelling",6,24,6,6,6,3,3,180.5,9,8,7],["2023-2024","Midden","Spelling",7,28,7,7,7,4,3,196,6,12,10],["2023-2024","Midden","Spelling",8,28,4,5,6,6,7,202.4,5,9,14],["2023-2024","Midden","Technisch lezen (DMT)",3,28,4,5,6,6,7,103.5,null,null,null],["2023-2024","Midden","Technisch lezen (DMT)",4,22,3,3,5,6,5,124.3,null,null,null],["2023-2024","Midden","Technisch lezen (DMT)",5,21,6,6,5,3,1,146.2,null,null,null],["2023-2024","Midden","Technisch lezen (DMT)",6,24,7,6,4,4,3,160.8,null,null,null],["2023-2024","Midden","Technisch lezen (DMT)",7,28,8,7,6,4,3,179.9,null,null,null],["2023-2024","Midden","Technisch lezen (DMT)",8,28,3,4,5,7,9,192.5,null,null,null],["2023-2024","Eind","Begrijpend lezen",3,28,3,4,5,7,9,116.9,null,null,null],["2023-2024","Eind","Begrijpend lezen",4,22,5,5,4,4,4,139.1,null,null,null],["2023-2024","Eind","Begrijpend lezen",5,21,5,5,4,4,3,158,null,null,null],["2023-2024","Eind","Begrijpend lezen",6,24,6,5,5,4,4,171.8,7,9,8],["2023-2024","Eind","Begrijpend lezen",7,28,7,6,5,5,5,186.7,5,10,13],["2023-2024","Eind","Begrijpend lezen",8,null,null,null,null,null,null,null,null,null,null],["2023-2024","Eind","Rekenen-Wiskunde",3,28,3,4,5,7,9,154.7,null,null,null],["2023-2024","Eind","Rekenen-Wiskunde",4,22,6,5,4,4,3,177.7,null,null,null],["2023-2024","Eind","Rekenen-Wiskunde",5,21,6,5,5,3,2,198.5,null,null,null],["2023-2024","Eind","Rekenen-Wiskunde",6,24,6,5,6,4,3,220.4,7,12,5],["2023-2024","Eind","Rekenen-Wiskunde",7,28,6,6,6,5,5,237.3,6,14,8],["2023-2024","Eind","Rekenen-Wiskunde",8,null,null,null,null,null,null,null,null,null,null],["2023-2024","Eind","Spelling",3,28,4,5,5,6,8,140.6,null,null,null],["2023-2024","Eind","Spelling",4,22,5,5,4,4,4,156.6,null,null,null],["2023-2024","Eind","Spelling",5,21,7,5,4,3,2,173.2,null,null,null],["2023-2024","Eind","Spelling",6,24,6,5,5,4,4,185.7,7,9,8],["2023-2024","Eind","Spelling",7,28,7,6,6,5,4,200.5,5,11,12],["2023-2024","Eind","Spelling",8,null,null,null,null,null,null,null,null,null,null],["2023-2024","Eind","Technisch lezen (DMT)",3,28,3,4,5,7,9,109.6,null,null,null],["2023-2024","Eind","Technisch lezen (DMT)",4,22,4,4,4,5,5,135.4,null,null,null],["2023-2024","Eind","Technisch lezen (DMT)",5,21,7,5,4,3,2,154.4,null,null,null],["2023-2024","Eind","Technisch lezen (DMT)",6,24,6,5,5,4,4,172.9,null,null,null],["2023-2024","Eind","Technisch lezen (DMT)",7,28,7,6,5,5,5,187.5,null,null,null],["2023-2024","Eind","Technisch lezen (DMT)",8,null,null,null,null,null,null,null,null,null,null],["2024-2025","Midden","Begrijpend lezen",3,28,7,7,5,5,4,118.3,null,null,null],["2024-2025","Midden","Begrijpend lezen",4,27,4,3,3,8,9,126.1,null,null,null],["2024-2025","Midden","Begrijpend lezen",5,23,4,4,5,5,5,146.8,null,null,null],["2024-2025","Midden","Begrijpend lezen",6,21,6,6,5,2,2,165.9,8,7,6],["2024-2025","Midden","Begrijpend lezen",7,23,7,6,4,3,3,181.2,5,8,10],["2024-2025","Midden","Begrijpend lezen",8,29,6,6,7,5,5,197,3,9,17],["2024-2025","Midden","Rekenen-Wiskunde",3,28,8,6,6,5,3,152.1,null,null,null],["2024-2025","Midden","Rekenen-Wiskunde",4,27,4,4,4,7,8,164.9,null,null,null],["2024-2025","Midden","Rekenen-Wiskunde",5,23,4,4,5,5,5,187.8,null,null,null],["2024-2025","Midden","Rekenen-Wiskunde",6,21,4,4,4,5,4,209.5,8,11,2],["2024-2025","Midden","Rekenen-Wiskunde",7,23,5,4,4,5,5,229.5,5,13,5],["2024-2025","Midden","Rekenen-Wiskunde",8,29,8,7,5,5,4,251.1,3,15,11],["2024-2025","Midden","Spelling",3,28,8,6,6,4,4,140.5,null,null,null],["2024-2025","Midden","Spelling",4,27,3,4,6,6,8,148.8,null,null,null],["2024-2025","Midden","Spelling",5,23,5,4,5,5,4,164.9,null,null,null],["2024-2025","Midden","Spelling",6,21,6,6,3,3,3,183.2,7,9,5],["2024-2025","Midden","Spelling",7,23,7,6,4,3,3,196.9,6,7,10],["2024-2025","Midden","Spelling",8,29,8,7,7,3,4,210.7,3,9,17],["2024-2025","Midden","Technisch lezen (DMT)",3,28,9,7,5,4,3,111.2,null,null,null],["2024-2025","Midden","Technisch lezen (DMT)",4,27,2,5,5,7,8,120.1,null,null,null],["2024-2025","Midden","Technisch lezen (DMT)",5,23,4,4,5,5,5,141.9,null,null,null],["2024-2025","Midden","Technisch lezen (DMT)",6,21,4,4,5,4,4,163,null,null,null],["2024-2025","Midden","Technisch lezen (DMT)",7,23,7,6,4,3,3,179.8,null,null,null],["2024-2025","Midden","Technisch lezen (DMT)",8,29,5,5,6,7,6,197.6,null,null,null],["2024-2025","Eind","Begrijpend lezen",3,28,8,7,6,4,3,127.9,null,null,null],["2024-2025","Eind","Begrijpend lezen",4,27,3,4,4,7,9,136.5,null,null,null],["2024-2025","Eind","Begrijpend lezen",5,23,5,5,5,4,4,157.2,null,null,null],["2024-2025","Eind","Begrijpend lezen",6,21,6,5,4,3,3,172.8,6,8,7],["2024-2025","Eind","Begrijpend lezen",7,23,6,5,5,4,3,188.1,4,8,11],["2024-2025","Eind","Begrijpend lezen",8,null,null,null,null,null,null,null,null,null,null],["2024-2025","Eind","Rekenen-Wiskunde",3,28,9,7,5,4,3,162.8,null,null,null],["2024-2025","Eind","Rekenen-Wiskunde",4,27,4,5,5,6,7,174.7,null,null,null],["2024-2025","Eind","Rekenen-Wiskunde",5,23,5,5,4,5,4,199.4,null,null,null],["2024-2025","Eind","Rekenen-Wiskunde",6,21,5,5,4,4,3,221.9,6,11,4],["2024-2025","Eind","Rekenen-Wiskunde",7,23,6,5,4,4,4,240.7,4,12,7],["2024-2025","Eind","Rekenen-Wiskunde",8,null,null,null,null,null,null,null,null,null,null],["2024-2025","Eind","Spelling",3,28,9,7,5,4,3,149.7,null,null,null],["2024-2025","Eind","Spelling",4,27,4,5,5,6,7,155.1,null,null,null],["2024-2025","Eind","Spelling",5,23,6,5,4,4,4,172.2,null,null,null],["2024-2025","Eind","Spelling",6,21,5,5,4,4,3,189.3,6,8,7],["2024-2025","Eind","Spelling",7,23,6,5,4,4,4,204,4,8,11],["2024-2025","Eind","Spelling",8,null,null,null,null,null,null,null,null,null,null],["2024-2025","Eind","Technisch lezen (DMT)",3,28,8,6,5,5,4,119.4,null,null,null],["2024-2025","Eind","Technisch lezen (DMT)",4,27,3,4,6,6,8,129.4,null,null,null],["2024-2025","Eind","Technisch lezen (DMT)",5,23,6,5,4,4,4,152.6,null,null,null],["2024-2025","Eind","Technisch lezen (DMT)",6,21,5,5,4,4,3,173.1,null,null,null],["2024-2025","Eind","Technisch lezen (DMT)",7,23,5,5,5,4,4,191.6,null,null,null],["2024-2025","Eind","Technisch lezen (DMT)",8,null,null,null,null,null,null,null,null,null,null],["2025-2026","Midden","Begrijpend lezen",3,24,2,3,5,6,8,109.8,null,null,null],["2025-2026","Midden","Begrijpend lezen",4,29,6,6,6,6,5,133.7,null,null,null],["2025-2026","Midden","Begrijpend lezen",5,27,5,4,4,7,7,142.8,null,null,null],["2025-2026","Midden","Begrijpend lezen",6,22,6,5,4,4,3,164.3,7,8,7],["2025-2026","Midden","Begrijpend lezen",7,22,7,5,5,3,2,182.2,6,6,10],["2025-2026","Midden","Begrijpend lezen",8,23,5,5,4,5,4,196.2,3,8,12],["2025-2026","Midden","Rekenen-Wiskunde",3,24,1,2,6,7,8,143.1,null,null,null],["2025-2026","Midden","Rekenen-Wiskunde",4,29,6,6,6,6,5,171.7,null,null,null],["2025-2026","Midden","Rekenen-Wiskunde",5,27,5,5,5,6,6,186.1,null,null,null],["2025-2026","Midden","Rekenen-Wiskunde",6,22,6,5,5,3,3,209.4,7,12,3],["2025-2026","Midden","Rekenen-Wiskunde",7,22,6,6,5,3,2,232.1,5,12,5],["2025-2026","Midden","Rekenen-Wiskunde",8,23,6,6,5,3,3,251.1,3,13,7],["2025-2026","Midden","Spelling",3,24,2,3,5,6,8,131.6,null,null,null],["2025-2026","Midden","Spelling",4,29,7,8,6,4,4,156.8,null,null,null],["2025-2026","Midden","Spelling",5,27,3,4,6,7,7,160.2,null,null,null],["2025-2026","Midden","Spelling",6,22,6,6,4,3,3,181.2,8,8,6],["2025-2026","Midden","Spelling",7,22,7,5,5,3,2,197.1,6,8,8],["2025-2026","Midden","Spelling",8,23,5,5,5,4,4,208.5,2,8,13],["2025-2026","Midden","Technisch lezen (DMT)",3,24,4,3,3,7,7,100.8,null,null,null],["2025-2026","Midden","Technisch lezen (DMT)",4,29,9,8,6,3,3,130.6,null,null,null],["2025-2026","Midden","Technisch lezen (DMT)",5,27,3,3,5,7,9,139.8,null,null,null],["2025-2026","Midden","Technisch lezen (DMT)",6,22,5,4,4,5,4,163.5,null,null,null],["2025-2026","Midden","Technisch lezen (DMT)",7,22,7,5,5,3,2,181.4,null,null,null],["2025-2026","Midden","Technisch lezen (DMT)",8,23,7,6,4,3,3,199,null,null,null],["2025-2026","Eind","Begrijpend lezen",3,24,3,4,4,6,7,119,null,null,null],["2025-2026","Eind","Begrijpend lezen",4,29,8,7,5,5,4,144.4,null,null,null],["2025-2026","Eind","Begrijpend lezen",5,27,4,5,5,6,7,153.1,null,null,null],["2025-2026","Eind","Begrijpend lezen",6,22,5,4,5,4,4,173,6,8,8],["2025-2026","Eind","Begrijpend lezen",7,22,6,5,4,4,3,189.2,4,7,11],["2025-2026","Eind","Begrijpend lezen",8,null,null,null,null,null,null,null,null,null,null],["2025-2026","Eind","Rekenen-Wiskunde",3,24,2,3,5,6,8,154.9,null,null,null],["2025-2026","Eind","Rekenen-Wiskunde",4,29,8,7,5,5,4,183.3,null,null,null],["2025-2026","Eind","Rekenen-Wiskunde",5,27,4,4,6,6,7,193.6,null,null,null],["2025-2026","Eind","Rekenen-Wiskunde",6,22,5,5,4,4,4,219.3,6,12,4],["2025-2026","Eind","Rekenen-Wiskunde",7,22,6,5,4,4,3,241.3,4,11,7],["2025-2026","Eind","Rekenen-Wiskunde",8,null,null,null,null,null,null,null,null,null,null],["2025-2026","Eind","Spelling",3,24,3,4,4,6,7,141.1,null,null,null],["2025-2026","Eind","Spelling",4,29,8,7,5,5,4,161.8,null,null,null],["2025-2026","Eind","Spelling",5,27,4,5,5,6,7,169.2,null,null,null],["2025-2026","Eind","Spelling",6,22,5,5,4,4,4,187,6,8,8],["2025-2026","Eind","Spelling",7,22,6,5,4,4,3,201.6,4,8,10],["2025-2026","Eind","Spelling",8,null,null,null,null,null,null,null,null,null,null],["2025-2026","Eind","Technisch lezen (DMT)",3,24,3,4,4,6,7,112.9,null,null,null],["2025-2026","Eind","Technisch lezen (DMT)",4,29,10,7,5,4,3,137.1,null,null,null],["2025-2026","Eind","Technisch lezen (DMT)",5,27,3,4,6,6,8,148.4,null,null,null],["2025-2026","Eind","Technisch lezen (DMT)",6,22,6,5,4,4,3,172.9,null,null,null],["2025-2026","Eind","Technisch lezen (DMT)",7,22,5,5,4,4,4,193.2,null,null,null],["2025-2026","Eind","Technisch lezen (DMT)",8,null,null,null,null,null,null,null,null,null,null]];
// online: wie is ingelogd en wat mag die persoon (de server controleert dit ook bij elke actie)
const BOOT=JSON.parse(document.getElementById("boot").textContent),ME=BOOT.user,CAN_EDIT=ME.role!="leerkracht",IS_ADMIN=ME.role=="beheerder";
// de laatste zes schooljaren; een nieuw schooljaar begint op 1 augustus
const NU=new Date(),CY=NU.getMonth()>=7?NU.getFullYear():NU.getFullYear()-1;
const JAREN=Array.from({length:CY+3-2010},(_,i)=>`${2010+i}-${2011+i}`),NUJ=`${CY}-${CY+1}`,MET=["Midden","Eind"],GR=[3,4,5,6,7,8];
const VAK=["Begrijpend lezen","Rekenen-Wiskunde","Spelling","Technisch lezen (DMT)"],DMT=VAK[3],REFV=6;
const COH=Array.from({length:CY+8-2010},(_,i)=>2011+i);
const gemN=a=>{const n=a.filter(x=>typeof x=="number");return n.length?Math.round(n.reduce((t,x)=>t+x,0)/n.length*10)/10:null},vs0=(a,s)=>{const n=GR.map((_,i)=>a+i*s);return[...n,gemN(n)]};
const INST={school:BOOT.school.name,
 nn:[{a:1,b:3,r:"min",p:Object.fromEntries(VAK.map(v=>[v,Array(7).fill(.6)]))}],
 vs:{"Begrijpend lezen|Midden":vs0(112,16),"Begrijpend lezen|Eind":vs0(120,16),"Rekenen-Wiskunde|Midden":vs0(145,20),"Rekenen-Wiskunde|Eind":vs0(155,20),"Spelling|Midden":vs0(134,14),"Spelling|Eind":vs0(141,14),"Technisch lezen (DMT)|Midden":vs0(104,18),"Technisch lezen (DMT)|Eind":vs0(113,18)},
 // [1F of hoger, 2F/1S]: streefwaarden voor groep 6 en 7 (voorbeelden), signaalwaarden voor groep 8
 sig:{"Begrijpend lezen":{6:[.75,.45],7:[.8,.55],8:[.9,.7]},"Spelling":{6:[.75,.45],7:[.8,.55],8:[.9,.7]},"Rekenen-Wiskunde":{6:[.75,.45],7:[.8,.55],8:[.9,.7]}}};
const LA=[.85,.65]; // landelijke ambitie eind groep 8: 85% 1F, 65% 1S/2F (vast, voor alle scholen)
for(const q in INST.vs)INST.vs[q][6]=gemN(INST.vs[q].slice(0,5));
const KEY="groepskompas-keuzes-"+ME.id,clone=o=>JSON.parse(JSON.stringify(o));
const leeg=()=>JAREN.flatMap(j=>MET.flatMap(m=>VAK.flatMap(v=>GR.map(g=>[j,m,v,g,null,null,null,null,null,null,null,null,null,null]))));
const fresh=()=>({d:leeg(),i:clone(INST),k:{vak:VAK[1],met:"Eind",jaar:NUJ,gr:6,coh:CY+1,nj:5}});
// normen van de server aanvullen tot de vorm die de app verwacht
const mig=i=>{const b=clone(INST);if(!i||typeof i!="object")return b;if(i.demo===true)b.demo=true;if(i.sb&&typeof i.sb=="object"&&Array.isArray(i.sb.q))b.sb={q:i.sb.q};if(i.gb&&typeof i.gb=="object"&&(Array.isArray(i.gb.q)||Array.isArray(i.gb.r)))b.gb=i.gb.v==2?{v:2,r:Array.isArray(i.gb.r)?i.gb.r:[],...(Array.isArray(i.gb.q)?{q:i.gb.q}:{})}:{q:i.gb.q,th:Array.isArray(i.gb.th)?i.gb.th:[]};if(i.lvs=="iep"||i.lvs=="boom"||i.lvs=="dia")b.lvs=i.lvs;if(i.par&&typeof i.par=="object"&&!Array.isArray(i.par))b.par=i.par;if(i.pg&&typeof i.pg=="object"&&!Array.isArray(i.pg))b.pg=i.pg;if(i.kleur&&/^#[0-9a-f]{6}$/i.test(i.kleur.d||"")&&/^#[0-9a-f]{6}$/i.test(i.kleur.o||""))b.kleur={d:i.kleur.d,o:i.kleur.o};b.nn=Array.isArray(i.nn)?i.nn:b.nn;for(const q in b.vs)if(Array.isArray(i.vs?.[q]))b.vs[q]=Array.from({length:7},(_,n)=>i.vs[q][n]??null);for(const v in b.sig)for(const g of[6,7,8])if(Array.isArray(i.sig?.[v]?.[g]))b.sig[v][g]=i.sig[v][g];return b};
let WHO={},VERS=null,S=fresh(),LOADED=false,GATE=null,SCHOOL={},TEAM=null,LOG=null,pending=false,syncT=null,last={rows:{},i:""};
try{const k=JSON.parse(localStorage.getItem(KEY));if(k&&typeof k=="object")Object.assign(S.k,k)}catch{}
if(!JAREN.includes(S.k.jaar))S.k.jaar=NUJ;if(!COH.includes(S.k.coh))S.k.coh=CY+1;
const rkey=r=>r.slice(0,4).join("|"),snap=()=>{last={rows:Object.fromEntries(S.d.map(r=>[rkey(r),JSON.stringify(r)])),i:JSON.stringify(S.i),p:Object.fromEntries((S.p||[]).map(r=>[pkey(r),JSON.stringify(r)])),xo:Object.assign({},S.x||{})}};
// keuzes (vak, jaar, ...) blijven in deze browser; resultaten en normen gaan naar de server
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S.k))}catch{}if(CAN_EDIT&&LOADED&&!GATE){pending=true;setSt("Wijzigingen worden opgeslagen…");clearTimeout(syncT);syncT=setTimeout(push,700)}};
async function api(a,body){const r=await fetch("api.php?a="+a,{method:body?"POST":"GET",headers:body?{"Content-Type":"application/json","X-CSRF":BOOT.csrf}:{},body:body?JSON.stringify(body):undefined,credentials:"same-origin"});let d={};try{d=await r.json()}catch{}if(r.status==401){location.href="login.php";throw new Error("Je bent uitgelogd.")}if(!r.ok)throw new Error(d.error||"Er ging iets mis. Probeer het opnieuw.");return d}
const setSt=(t,bad)=>{const e=document.getElementById("st");if(e){e.textContent=t;e.className=bad?"bad":""}};
async function push(){const rows=S.d.filter(r=>last.rows[rkey(r)]!==JSON.stringify(r)),subs=(S.p||[]).filter(r=>(last.p||{})[pkey(r)]!==JSON.stringify(r)),xs=xDiff(),i=JSON.stringify(S.i),body={rows};if(i!==last.i)body.settings=S.i;if(!rows.length&&!subs.length&&!xs.length&&!body.settings){pending=false;setSt("Alles is opgeslagen");return}
 try{for(let k=0;k<Math.max(rows.length,subs.length,1);k+=400){const part={rows:rows.slice(k,k+400),subs:subs.slice(k,k+400),x:k?[]:xs};if(!k&&body.settings)part.settings=body.settings;await api("save",part)}rows.forEach(r=>{last.rows[rkey(r)]=JSON.stringify(r);WHO[rkey(r)]=[nuTxt(),ME.name]});last.p=last.p||{};subs.forEach(r=>last.p[pkey(r)]=JSON.stringify(r));last.xo=Object.assign({},S.x||{});VERS=null;if(body.settings)last.i=i;pending=false;setSt("Alles is opgeslagen")}catch(e){setSt("Niet opgeslagen: "+e.message,1);clearTimeout(syncT);syncT=setTimeout(push,15000)}}
addEventListener("beforeunload",e=>{if(pending){push();e.preventDefault();e.returnValue=""}});
// ---------- berekeningen (gelijk aan de Excel) ----------
const isN=x=>typeof x==="number"&&isFinite(x),r2=x=>Math.round(x*100+1e-9)/100;
function agg(f){const R=S.d.filter(r=>(!f.j||r[0]===f.j)&&r[1]===f.m&&r[2]===f.v&&(!f.g||r[3]===f.g)&&!(r[3]==8&&(f.m=="Eind"||!f.g)));
 const sum=g=>R.reduce((t,r)=>t+(g(r)||0),0),n=sum(r=>r[4]),nv=sum(r=>isN(r[10])?r[4]:0);
 const niv=[5,6,7,8,9].map(i=>n?sum(r=>r[i])/n:null),V=R.filter(r=>isN(r[10]));
 const ref=R.filter(r=>[11,12,13].some(i=>isN(r[i]))),rs=i=>ref.reduce((t,r)=>t+(r[i]||0),0),a=rs(11),b=rs(12),c=rs(13),rn=a+b+c;
 return{n,vs:nv?sum(r=>isN(r[10])?r[10]*r[4]:0)/nv:null,niv,raw:V.length?V.reduce((t,r)=>t+r[10],0)/V.length:null,ref:{n:rn,a,b,c,pa:rn?a/rn:null,p1:rn?(b+c)/rn:null,p2:rn?c/rn:null}}}
const dif=(a,b)=>isN(a)&&isN(b)?a-b:null;
const nVS=(v,m,g)=>S.i.vs[v+"|"+m][g?g-3:6]||null;
// niveaunormen: elke norm telt niveau a t/m b en eist minimaal of maximaal een percentage (leeg = niet toetsen)
const nN=(z,v,g)=>{const q=z.p[v][g?g-3:6];return q==null||!q&&z.r=="min"?null:q},xN=(z,a)=>a?.n?a.niv.slice(z.a-1,z.b).reduce((t,x)=>t+x,0):null;
const tN=(x,z,n)=>!isN(x)||n==null?"":(z.r=="min"?r2(x)>=n-1e-9:r2(x)<=n+1e-9)?"ok":"no";
const bN=(z,f)=>z.a==z.b?""+f(z.a):`${f(z.a)} ${z.b==z.a+1?"en":"t/m"} ${f(z.b)}`,lN=z=>bN(z,x=>x),lR=z=>bN(z,x=>ROM[x-1]),mN=z=>z.r=="min"?"min.":"max.",MN=z=>z.r=="min"?"minimaal":"maximaal";
const tVS=(x,n)=>isN(x)&&n?(x>=n-1e-9?"ok":"no"):"",tP=(x,n)=>isN(x)&&n?(r2(x)>=n-1e-9?"ok":"no"):"",tD=x=>!isN(x)||Math.abs(x)<.05?"":x>0?"up":"dn";
const f1=x=>isN(x)?x.toFixed(1).replace(".",","):"–",pc=x=>isN(x)?Math.round(x*100+1e-9)+"%":"–",sg=x=>isN(x)?(x>=.05?"+":"")+(Math.abs(x)<.05?"0,0":f1(x)):"–",pp=x=>{if(!isN(x))return"–";const y=Math.round(x*100+1e-9*Math.sign(x));return(y>0?"+":"")+(y||0)+" pp"};
// kolommen per niveaunorm; is de norm in alle rijen gelijk, dan staat hij in de kop
const c=(t,s)=>({t:String(t),s});
const hN=z=>lR(z).replace(/ /g,"\u00a0");
const nc=(v,L)=>S.i.nn.map(z=>{const ns=L.map(q=>nN(z,v,q.g)),same=ns.every(n=>n===ns[0]);return{z,same,h:`% niv ${hN(z)}`+(same&&ns[0]!=null?` (${mN(z)}\u00a0${pc(ns[0])})`:""),c:L.map((q,i)=>{const x=xN(z,q.a);return c(pc(x),tN(x,z,ns[i]))}),nh:`${z.r=="min"?"Min.":"Max."} niv ${hN(z)}`,nc:ns.map(n=>c(n==null?"–":pc(n)))}});
const hA=Q=>Q.map(q=>q.h),hB=Q=>Q.filter(q=>!q.same).map(q=>q.nh),cA=(Q,i)=>Q.map(q=>q.c[i]),cB=(Q,i)=>Q.filter(q=>!q.same).map(q=>q.nc[i]);
const kN=(v,g,a,wie)=>S.i.nn.map(z=>{const x=xN(z,a),n=nN(z,v,g);return["Niveau "+lR(z),pc(x),n==null?"geen norm ingesteld":`${wie}: ${MN(z)} ${pc(n)}`,tN(x,z,n)]});
const kpis=(a,b,n,d)=>[a,b,...n,...(n.length<2?[d]:[])];
const lijst=a=>a.length<2?a.join(""):a.slice(0,-1).join(", ")+" en "+a.at(-1);
const SJ=()=>S.d.some(r=>r[0]==S.k.jaar&&isN(r[4]))?S.k.jaar:LJ(),LJ=()=>[...JAREN].reverse().find(y=>S.d.some(r=>r[0]==y&&isN(r[4])))||NUJ,FJ=()=>Math.max(0,JAREN.findIndex(y=>S.d.some(r=>r[0]==y&&isN(r[4])))),gem=(s)=>s.toLowerCase(),G8="Groep 8 maakt alleen de begintoets (B8). Die staat bij de groepen, maar telt niet mee in het schoolgemiddelde. Zo gaan midden en eind over dezelfde leerlingen.",gn=(g,m)=>"Groep "+g+(g==8&&m!="Eind"?" (B8)":"");
// ---------- analyses: één model voor scherm én PDF ----------
const C={d:"#007c80",t:"#00a6a6",l:"#9ed9d9",lo:"#f9b872",o:"#f28c28",s:"#e6f6f5"},NC=[C.d,C.t,C.l,C.lo,C.o];
// invoer en resultaten gebruiken I t/m V, zoals Cito; de normkeuze bij Instellingen gebruikt 1 t/m 5
const ROM=["I","II","III","IV","V"],NIV=ROM.map(x=>"Niv\u00a0"+x);
const NLG=ROM.map((x,i)=>"Niveau "+x+(i==0?" (hoogst)":i==4?" (laagst)":""));
// het gekozen schooljaar plus het gekozen aantal schooljaren ervoor
let PRINTMODE=false; // true tijdens het maken van een download
const PRINTMAX=5,printJaren=j=>{const i=JAREN.indexOf(j),f=Math.min(FJ(),i);return i<0?[]:JAREN.slice(Math.max(f,i-PRINTMAX+1),i+1)},printSync=fn=>{const o=PRINTMODE;PRINTMODE=true;try{return fn()}finally{PRINTMODE=o}};
const venster=j=>{if(PRINTMODE)return printJaren(j);const i=JAREN.indexOf(j),f=Math.min(FJ(),i);return JAREN.slice(Math.max(f,i-S.k.nj),i+1)};
// per schooljaar [score midden, score eind]
// grafiek van één meting: lijn en norm in de kleur van die meting (oranje = midden, turquoise = eind)
const enkel=(n,m,L,nv)=>{const c=m=="Midden"?C.o:C.d;return{k:"line",x:L.map(x=>x.y||x.j),s:[{n:`${n}, ${/Groep 8$/.test(n)&&m=="Midden"?"begintoets (B8)":gem(m)+"meting"}`,c,v:L.map(x=>x.a.vs),lab:1},...(nv?[{n:`Norm ${gem(m)} ${f1(nv).replace(",0","")}`,c,v:L.map(()=>nv),dash:1,vol:1}]:[])]}};
const paren=(L,W)=>W.map(y=>MET.map(m=>L.find(x=>(x.y||x.j)==y&&x.m==m)?.a.vs??null));
const M={
school(){const{vak:v,jaar:j}=S.k,W=venster(j),bd=!!S.k.mb,nS=m=>nVS(v,m),ms=bd?MET:[S.k.met],vj=JAREN[JAREN.indexOf(j)-1],nm=m=>bd?" "+gem(m):"",mt=bd?"midden- en eindmeting":gem(ms[0])+"meting";
 // rijen per schooljaar en per groep; bij "midden en eind" staan beide metingen onder elkaar
 const J=W.flatMap(y=>{const i=JAREN.indexOf(y);return ms.map(m=>({y,m,a:agg({j:y,m,v,x8:bd}),p:i?agg({j:JAREN[i-1],m,v,x8:bd}).vs:null,eerst:!i,nv:nS(m)}))}),Q1=nc(v,J);
 const G=[...GR.filter(g=>g<8).flatMap(g=>ms.map(m=>({g,m,a:agg({j,m,v,g}),p:vj?agg({j:vj,m,v,g}).vs:null,nv:nVS(v,m,g)}))),{g:8,m:"Midden",b8:1,a:agg({j,m:"Midden",v,g:8}),p:vj?agg({j:vj,m:"Midden",v,g:8}).vs:null,nv:nVS(v,"Midden",8)}],T=ms.map(m=>({m,a:agg({j,m,v,x8:bd}),p:vj?agg({j:vj,m,v,x8:bd}).vs:null,nv:nS(m)})),Q2=nc(v,[...G,...T.map(x=>({a:x.a}))]),E=T.at(-1);
 const mks=Q=>Q.filter(q=>q.same&&(q.z.a==1||q.z.b==5)).map(q=>[q.z,nN(q.z,v)]).filter(q=>q[1]!=null).map(([z,n])=>[z.a==1?n:1-n,`niveau ${lR(z)}: ${mN(z)} ${pc(n)}`]);
 const zin=(A,vol)=>S.i.nn.map((z,i)=>{const x=xN(z,A),n=nN(z,v);return`${pc(x)} ${i||!vol?"":"van de leerlingen "}zit op niveau ${lR(z)}${n==null?"":` (norm ${MN(z)} ${pc(n)}: ${tN(x,z,n)=="ok"?"behaald":"niet behaald"})`}`}).join("; ");
 const tel=m=>{const t=G.filter(x=>!x.b8&&x.m==m&&tVS(x.a.vs,x.nv)),no=t.filter(x=>tVS(x.a.vs,x.nv)=="no").map(x=>x.g);return{t:t.length,ok:t.length-no.length,no}};
 const V=T.filter(x=>x.a.n),lead1=!V.length?"Voor deze keuze zijn geen resultaten ingevuld.":!S.i.nn.length?"":bd?V.map(x=>`${x.m}: ${zin(x.a)}.`).join(" "):zin(V[0].a,1)+".";
 const K=V.map(x=>({m:x.m,...tel(x.m)})).filter(x=>x.t),lead2=!K.length?"":bd?"Norm voor de vaardigheidsscore: "+K.map(x=>`${gem(x.m)} ${x.ok} van de ${x.t} groepen gehaald${x.no.length?` (niet in groep ${lijst(x.no)})`:""}`).join(", ")+".":`${K[0].ok} van de ${K[0].t} groepen halen de norm voor de vaardigheidsscore${K[0].no.length?`; onder de norm: groep ${lijst(K[0].no)}`:""}.`;
 const d=dif(E.a.vs,E.p),kk=kN(v,0,E.a,"schoolnorm").map(k=>bd?[k[0]+", eind",...k.slice(1)]:k);
 return{lead1,lead2,title:"Schoolanalyse",sub:`${v}, ${mt} ${j}`,lead:[lead1,lead2].filter(Boolean).join(" "),
 kpi:bd?kpis(...T.map(x=>["Gem. score "+gem(x.m),f1(x.a.vs),(x.nv?`norm ${f1(x.nv).replace(",0","")}, `:"")+(isN(dif(x.a.vs,x.p))?`vorig jaar ${sg(dif(x.a.vs,x.p))}`:"gewogen"),tVS(x.a.vs,x.nv)]),kk,["Aantal leerlingen",E.a.n||"–",xTekst(j,"Eind",v,[3,4,5,6,7])||"in de analyse bij eind"]):kpis(["Gem. vaardigheidsscore",f1(E.a.vs),E.nv?"norm "+f1(E.nv).replace(",0",""):"gewogen per leerling",tVS(E.a.vs,E.nv)],["Verschil met vorig jaar",sg(d),"zelfde meting",tD(d)],kk,["Aantal leerlingen",E.a.n||"–",xTekst(j,ms[0],v,[3,4,5,6,7])||"in de analyse"]),
 parts:[{h:`Schoolgemiddelde door de jaren, ${mt}`,chart:bd?{k:"paar",x:W,p:paren(J,W),nv:ms.map(m=>nS(m))}:enkel("Gem. vaardigheidsscore (gewogen)",ms[0],J,nVS(v,ms[0])),h1:bd?54:56,
  chart2:{h:"Verdeling over de niveaus per schooljaar, alle leerlingen",k:"stack",l:J.map(x=>bd?x.y.slice(2,5)+x.y.slice(7)+nm(x.m):x.y),n:NLG,c:NC,v:J.map(x=>x.a.niv),mk:mks(Q1),per:ms.length},h2:14+J.length*(bd?3.9:7.4),f:bd?27:20,
  head:["Schooljaar","Aantal lln","Gem. VS (gewogen)",...NIV,...hA(Q1),"Verschil vorig jaar","Ongewogen gem.","Norm VS"],rows:J.map((x,i)=>{const e=dif(x.a.vs,x.p);return{c:[c(x.y+nm(x.m)),c(x.a.n||"–"),c(f1(x.a.vs),tVS(x.a.vs,x.nv)),...x.a.niv.map(y=>c(pc(y))),...cA(Q1,i),c(x.eerst?"":sg(e),tD(e)),c(f1(x.a.raw)),c(x.nv?f1(x.nv).replace(",0",""):"–")]}}),note:"Gewogen gemiddelde: elke leerling telt even zwaar, ongeacht de groepsgrootte. "+G8+(bd?" Groei = eindmeting min middenmeting in hetzelfde schooljaar. Verschil vorig jaar = dezelfde meting een jaar eerder.":"")},
 {h:`Groepen in ${j}${bd?", midden en eind":""}`,chart:{k:"stack",l:G.map(x=>(x.b8?"Groep 8 (B8)":"Groep "+x.g+nm(x.m))),n:NLG,c:NC,v:G.map(x=>x.a.niv),mk:mks(Q2),per:ms.length},h1:bd?100:88,f:bd?27:20,
  head:["Groep","Aantal lln","Gem. VS",...NIV,...hA(Q2),"VS vorig jaar","Verschil","Norm VS",...hB(Q2)],rows:[...G.map((x,i)=>({c:[c((x.b8?"Groep 8 (B8)":"Groep "+x.g+nm(x.m))),c(x.a.n||"–"),c(f1(x.a.vs),tVS(x.a.vs,x.nv)),...x.a.niv.map(y=>c(pc(y))),...cA(Q2,i),c(f1(x.p)),c(sg(dif(x.a.vs,x.p)),tD(dif(x.a.vs,x.p))),c(x.nv??"–"),...cB(Q2,i)]})),...T.map((x,i)=>({tot:1,c:[c("School"+nm(x.m)),c(x.a.n||"–"),c(f1(x.a.vs),tVS(x.a.vs,x.nv)),...x.a.niv.map(y=>c(pc(y))),...cA(Q2,G.length+i),c(f1(x.p)),c(sg(dif(x.a.vs,x.p)),tD(dif(x.a.vs,x.p))),c(x.nv?f1(x.nv).replace(",0",""):"–"),...cB(Q2,G.length+i)]}))],note:"Groep 8 (B8) telt niet mee in de schoolrij. Vorig jaar is dezelfde jaargroep met andere leerlingen. Dezelfde leerlingen volg je bij Cohort."}]}},
groep(){const{vak:v,gr:g}=S.k,bd=!!S.k.gb&&g<8,ms=g==8?["Midden"]:bd?MET:[S.k.met],nm=m=>bd?" "+gem(m):"";
 const W=venster(SJ()),R=W.flatMap(j=>{const i=JAREN.indexOf(j);return ms.map(m=>({j,m,a:agg({j,m,v,g}),s:agg({j,m,v}).vs,p:i?agg({j:JAREN[i-1],m,v,g}).vs:null,eerst:!i,nv:nVS(v,m,g)}))}),Q=nc(v,R.map(x=>({a:x.a,g}))),T=R.slice(-ms.length),L=T.at(-1),d=dif(L.a.vs,L.p);
 const K=ms.map(m=>{const t=R.filter(x=>x.m==m&&tVS(x.a.vs,x.nv));return{m,t:t.length,ok:t.filter(x=>tVS(x.a.vs,x.nv)=="ok").length}}).filter(x=>x.t),kk=kN(v,g,L.a,"norm").map(k=>bd?[k[0]+", eind",...k.slice(1)]:k),nt=x=>x.nv?", norm "+x.nv:"";
 const ts=["T.o.v. school"+(bd?", eind":""),sg(dif(L.a.vs,L.s)),"schoolgemiddelde "+f1(L.s)];if(!bd)ts[0]="Ten opzichte van school";
 return{title:`Groep ${g} door de jaren`,sub:`${v}, ${bd?"midden- en eindmeting":g==8?"begintoets (B8)":gem(ms[0])+"meting"}`,lead:(g==8?G8+" ":"")+(K.length?`Groep ${g} haalde de norm voor de vaardigheidsscore ${bd?"bij "+K.map(x=>`${x.ok} van de ${x.t} ${gem(x.m)}metingen`).join(" en "):`in ${K[0].ok} van de ${K[0].t} schooljaren`}. `:"")+"Elk jaar zitten er andere leerlingen in de groep.",
 kpi:bd?kpis(...T.map(x=>["Gem. score "+gem(x.m),f1(x.a.vs),SJ()+nt(x),tVS(x.a.vs,x.nv)]),kk,ts):kpis(["Gem. vaardigheidsscore",f1(L.a.vs),SJ()+nt(L),tVS(L.a.vs,L.nv)],["Verschil met vorig jaar",sg(d),"andere leerlingen",tD(d)],kk,ts),
 parts:[{h:`Gemiddelde vaardigheidsscore van groep ${g}`,chart:bd?{k:"paar",x:W,p:paren(R,W),nv:ms.map(m=>nVS(v,m,g))}:enkel("Groep "+g,ms[0],R,L.nv),h1:88,f:bd?27:20,
 head:["Schooljaar","Aantal lln","Gem. VS",...NIV,...hA(Q),"Verschil vorig jaar","Gem. school","T.o.v. school","Norm VS"],rows:R.map((x,i)=>{const e=dif(x.a.vs,x.p);return{c:[c(x.j+nm(x.m)),c(x.a.n||"–"),c(f1(x.a.vs),tVS(x.a.vs,x.nv)),...x.a.niv.map(y=>c(pc(y))),...cA(Q,i),c(x.eerst?"":sg(e),tD(e)),c(f1(x.s)),c(sg(dif(x.a.vs,x.s)),tD(dif(x.a.vs,x.s))),c(x.nv??"–")]}}),note:(bd?"Groei = eindmeting min middenmeting in hetzelfde schooljaar, dus bij dezelfde leerlingen. Verschil vorig jaar = dezelfde meting een jaar eerder. ":"")+"De vaardigheidsscore loopt op met de leerjaren. Vergelijk een groep dus vooral met de norm en met eerdere jaren."}]}},
cohort(){const{vak:v,coh}=S.k,R=GR.flatMap(g=>(g==8?["Midden"]:MET).map(m=>{const e=coh-8+g,j=(e-1)+"-"+e;return{g,m,j,a:agg({j,m,v,g}),nv:nVS(v,m,g)}})),Q=nc(v,R),F=R.filter(x=>isN(x.a.vs)),L=F.at(-1),A=F[0],t=F.filter(x=>x.nv),ok=t.filter(x=>tVS(x.a.vs,x.nv)=="ok").length;
 return{title:`Cohort ${coh}`,sub:`${v}, uitstroom groep 8 in ${coh}`,lead:!L?"Voor dit cohort zijn nog geen resultaten ingevuld.":(F.length>1?`Van groep ${A.g} (${gem(A.m)}) tot groep ${L.g} (${gem(L.m)}) groeide dit cohort ${f1(L.a.vs-A.a.vs)} punten. `:"")+(t.length?`Bij ${ok} van de ${t.length} metingen haalden de leerlingen de norm voor de vaardigheidsscore.`:""),
 kpi:kpis(["Laatste vaardigheidsscore",f1(L?.a.vs),L?`groep ${L.g}, ${gem(L.m)}${L.nv?", norm "+L.nv:""}`:"",L?tVS(L.a.vs,L.nv):""],["Totale groei",F.length>1?sg(L.a.vs-A.a.vs):"–","sinds de eerste meting"],kN(v,L?.g||8,L?.a,"norm"),["Metingen",F.length+" van 11","ingevuld"]),
 parts:[{h:"Groei van groep 3 tot en met groep 8",chart:{k:"line",x:R.map(x=>`Gr ${x.g} ${x.g==8?"B":x.m[0]}`),s:[{n:"Cohort "+coh,c:C.d,v:R.map(x=>x.a.vs),lab:1},{n:"Norm",c:C.o,v:R.map(x=>x.nv),dash:1}]},h1:84,
 head:["Groep en meting","Schooljaar","Aantal lln","Gem. VS",...NIV,...hA(Q),"Groei vorige meting","Norm VS",...hB(Q)],rows:R.map((x,i)=>{const e=i?dif(x.a.vs,R[i-1].a.vs):null;return{c:[c(x.g==8?"Groep 8 begin (B8)":`Groep ${x.g} ${gem(x.m)}`),c(x.j),c(x.a.n||"–"),c(f1(x.a.vs),tVS(x.a.vs,x.nv)),...x.a.niv.map(y=>c(pc(y))),...cA(Q,i),c(i?sg(e):"",tD(e)),c(x.nv??"–"),...cB(Q,i)]}}),note:"M = middenmeting, E = eindmeting, B = begintoets groep 8 (B8). Regels met een streepje hebben (nog) geen gegevens."}]}},
ref(){const{vak:v,met:m,jaar:j}=S.k,sub=`${v}, ${gem(m)}meting ${j}`;
 if(v===DMT)return{title:"Referentieniveaus",sub,lead:"Referentieniveaus zijn niet van toepassing op technisch lezen. Kies een ander vak.",kpi:[],parts:[]};
 const D1=g=>S.i.sig[v][g][0]||null,D2=g=>S.i.sig[v][g][1]||null,g3=GR.filter(g=>g>=REFV),R=g3.map(g=>({g,r:agg({j,m:g==8?"Midden":m,v,g}).ref})),W=venster(j),H=W.map(y=>g3.map(g=>agg({j:y,m:g==8?"Midden":m,v,g}).ref)),hoog=v===VAK[1]?"1S":"2F",t1=(x,g)=>tP(x,D1(g)),t2=(x,g)=>tP(x,D2(g)),dn=g=>"eigen doel";
 const any=R.some(x=>x.r.n),zin=(nm,f)=>{const ok=R.filter(x=>f(x)=="ok").map(x=>x.g),no=R.filter(x=>f(x)=="no").map(x=>x.g);return ok.length+no.length?`${nm}: ${[ok.length?"gehaald in groep "+lijst(ok):"",no.length?"niet gehaald in groep "+lijst(no):""].filter(Boolean).join(", ")}.`:""};
 const D=(x,n)=>n?c(pp(dif(x,n)),isN(x)?tP(x,n):""):c("–");
 return{title:"Referentieniveaus",sub,lead:any?["Elke groep toetsen we aan het eigen doel van de school. De doorgetrokken lijn is de landelijke ambitie voor het einde van groep 8: 85% 1F en 65% 1S/2F. Voor groep 8 gebruiken we de begintoets (B8).",zin("1F of hoger",x=>t1(x.r.p1,x.g)),zin(hoog,x=>t2(x.r.p2,x.g))].filter(Boolean).join(" "):"Voor deze keuze zijn geen referentieniveaus ingevuld.",
 kpi:R.map(x=>[`Groep ${x.g}: ${hoog}`,pc(x.r.p2),D2(x.g)?`${dn(x.g)} ${pc(D2(x.g))}`:"geen waarde ingesteld",t2(x.r.p2,x.g)]),
 parts:[{h:`Kerncijfers per groep, ${j}`,chart:{k:"stack",l:R.map(x=>gn(x.g)),n:[hoog,"1F","Nog niet 1F"],c:[C.d,C.l,C.o],v:R.map(x=>[x.r.p2,x.r.n?x.r.b/x.r.n:null,x.r.pa]),mk:[],rk:R.map(x=>[D2(x.g),D1(x.g)].filter(Boolean)),rn:`Doel ${hoog} (links) en 1F of hoger (rechts)`},h1:42,
 head:["Groep","Aantal lln","Nog niet 1F","1F",hoog,"% nog niet 1F","% 1F of hoger","% "+hoog,"Doel 1F","Doel "+hoog,"1F t.o.v. doel",hoog+" t.o.v. doel"],rows:R.map(({g,r})=>({c:[c(gn(g)),c(r.n||"–"),c(r.n?r.a:"–"),c(r.n?r.b:"–"),c(r.n?r.c:"–"),c(pc(r.pa)),c(pc(r.p1),t1(r.p1,g)),c(pc(r.p2),t2(r.p2,g)),c(pc(D1(g))),c(pc(D2(g))),D(r.p1,D1(g)),D(r.p2,D2(g))]})),note:"Doel = het eigen doel van de school voor die groep. Landelijke ambitie eind groep 8: 85% 1F of hoger en 65% 1S/2F. Verschil in procentpunten (pp). Bewust geen schooltotaal."},
 {h:"Percentage 1F of hoger door de jaren",chart:{k:"bars",x:W,s:g3.map((g,i)=>({n:gn(g),c:[C.d,C.o,C.l][i],v:H.map(r=>r[i].p1),ref:D1(g)})),rn:"Eigen doel per groep",sig:LA[0],sn:"Landelijke ambitie eind groep 8: 85%"},h1:46,chart2:{h:`Percentage ${hoog} door de jaren`,k:"bars",x:W,s:g3.map((g,i)=>({n:gn(g),c:[C.d,C.o,C.l][i],v:H.map(r=>r[i].p2),ref:D2(g)})),rn:"Eigen doel per groep",sig:LA[1],sn:"Landelijke ambitie eind groep 8: 65%"},h2:46,
 head:["Schooljaar",...g3.flatMap(g=>[`Groep ${g}: 1F of hoger${D1(g)?` (doel\u00a0${pc(D1(g))})`:""}`,`Groep ${g}: ${hoog}${D2(g)?` (doel\u00a0${pc(D2(g))})`:""}`])],rows:H.map((r,i)=>({c:[c(W[i]),...r.flatMap((q,k)=>[c(pc(q.p1),t1(q.p1,g3[k])),c(pc(q.p2),t2(q.p2,g3[k]))])]})),note:""}]}}
};
// ---------- tekenlaag: zelfde tekening naar SVG of PDF ----------
const esc=s=>String(s).replace(/[&<>"']/g,x=>`&#${x.charCodeAt(0)};`),n2=x=>+x.toFixed(2);
const svgCtx=(ink,mut,line,bg="#ffffff")=>({ink,mut,line,bg,o:"",
 rect(x,y,w,h,f,r=0){this.o+=`<rect x="${n2(x)}" y="${n2(y)}" width="${n2(Math.max(w,0))}" height="${n2(h)}" rx="${r}" fill="${f}"/>`},
 path(p,col,w,dash){this.o+=`<polyline points="${p.map(q=>n2(q[0])+","+n2(q[1])).join(" ")}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="${dash?"butt":"round"}" stroke-linejoin="round"${dash?` stroke-dasharray="${w*3} ${w*2}"`:""}/>`},
 img(h,x,y,w,hh){this.o+=`<image href="${h}" x="${n2(x)}" y="${n2(y)}" width="${n2(w)}" height="${n2(hh)}" preserveAspectRatio="xMidYMid meet"/>`},
 tri(p,f){this.o+=`<polygon points="${p.map(q=>n2(q[0])+","+n2(q[1])).join(" ")}" fill="${f}"/>`},
 dot(x,y,r,f){this.o+=`<circle cx="${n2(x)}" cy="${n2(y)}" r="${r}" fill="${f}"/>`},
 text(t,x,y,s,f,b,a="start"){this.o+=`<text x="${n2(x)}" y="${n2(y)}" font-size="${s}" fill="${f||this.ink}"${b?' font-weight="700"':""} text-anchor="${a}">${esc(t)}</text>`},
 w(t,s,b){return tw(t,s,b)}});
const mc=document.createElement("canvas").getContext("2d"),tw=(t,s,b)=>{mc.font=(b?"700 ":"")+"100px Helvetica,Arial,sans-serif";return mc.measureText(t).width*s/100};
const pdfCtx=d=>({ink:"#12302f",mut:"#4c6867",line:"#d3e4e3",bg:"#ffffff",
 rect(x,y,w,h,f,r=0){d.setFillColor(f);w=Math.max(w,.01);r?d.roundedRect(x,y,w,h,r,r,"F"):d.rect(x,y,w,h,"F")},
 path(p,col,w,dash){d.setDrawColor(col);d.setLineWidth(w);d.setLineCap(dash?0:1);d.setLineJoin(1);d.setLineDashPattern(dash?[w*3,w*2]:[],0);d.lines(p.slice(1).map((q,i)=>[q[0]-p[i][0],q[1]-p[i][1]]),p[0][0],p[0][1]);d.setLineDashPattern([],0)},
 dot(x,y,r,f){d.setFillColor(f);d.circle(x,y,r,"F")},
 img(h,x,y,w,hh){try{d.addImage(h,h.startsWith("data:image/png")?"PNG":"JPEG",x,y,w,hh)}catch(e){}},
 tri(p,f){d.setFillColor(f);d.triangle(p[0][0],p[0][1],p[1][0],p[1][1],p[2][0],p[2][1],"F")},
 text(t,x,y,s,f,b,a="start"){d.setFont("helvetica",b?"bold":"normal");d.setFontSize(s/.352778);d.setTextColor(f||this.ink);d.text(String(t),x,y,{align:{start:"left",middle:"center",end:"right"}[a]})},
 w(t,s,b){d.setFont("helvetica",b?"bold":"normal");d.setFontSize(s/.352778);return d.getTextWidth(String(t))}});
// logo: de J is de hoogste staaf; de haak draagt de kleinere staven
function logo(g,x,y,z,dark){const q=z/44,P=a=>a.map(p=>[x+p[0]*q,y+p[1]*q]);
 // kompas in een cirkel, vaste kleuren van Groepskompas (licht: teal cirkel; dark: witte cirkel voor op teal)
 const bg=dark?"#ffffff":"#007c80",rc=dark?"#007c80":"#ffffff",s1=dark?"#007c80":"#ffffff",s2=dark?"#005a5d":"#cfe7e6";
 g.dot(x+22*q,y+22*q,20*q,bg);
 const ring=[];for(let i=0;i<=96;i++){const t=2*Math.PI*i/96;ring.push([22+15*Math.cos(t),22+15*Math.sin(t)])}
 g.path(P(ring),rc,2*q);
 g.tri(P([[22,8],[27,22],[22,22]]),"#f28c28");g.tri(P([[22,8],[17,22],[22,22]]),"#d9731a");
 g.tri(P([[22,36],[17,22],[22,22]]),s1);g.tri(P([[22,36],[27,22],[22,22]]),s2);
 if(dark)g.dot(x+22*q,y+22*q,2.2*q,"#ffffff")}
const legend=(g,it,x,y,w,u)=>{let a=x;for(const[n,col,dash]of it){const l=g.w(n,u)*1.08+u*2.6;if(a+l>x+w&&a>x){a=x;y+=u*1.5}dash==null?g.rect(a,y-u*.75,u*.9,u*.9,col,u*.15):g.path([[a,y-u*.3],[a+u*1.3,y-u*.3]],col,u*.22,dash);g.text(n,a+u*1.6,y,u,g.mut);a+=l}return y+u*.7};
const SIG="#c2185b"; // eigen kleur voor de signaalwaarde, het einddoel in groep 8
const CH={
// per schooljaar een streep van de middenmeting naar de eindmeting, met de groei eronder
paar(g,d,x,y,w,h,u){const nv=d.nv||[],y0=legend(g,[["Middenmeting (M)",C.o],["Eindmeting (E)",C.d],["Groei van M naar E",g.mut,0],...nv.map((n,i)=>isN(n)?["Norm "+(i?"eind ":"midden ")+f1(n).replace(",0",""),i?C.d:C.o,1]:0).filter(Boolean)],x,y+u,w,u)+u*1.2,V=[...d.p.flat(),...nv].filter(isN);
 if(!d.p.flat().some(isN)){g.text("Geen gegevens voor deze keuze",x+w/2,y+h/2,u*1.2,g.mut,0,"middle");return}
 let lo=Math.min(...V),hi=Math.max(...V);const sp=Math.max(hi-lo,8),st=[1,2,5,10,20,25,50].find(q=>sp/q<=4.5)||100;lo=Math.floor((lo-st*.35)/st)*st;hi=Math.ceil((hi+st*.35)/st)*st;
 const L=x+u*3.6,R=x+w,B=y+h-u*3.3,Y=v=>B-(B-y0)*(v-lo)/(hi-lo),gw=(R-L)/d.x.length,sm=gw<u*6,z=sm?u*.82:u;
 for(let v=lo;v<=hi+st/2;v+=st){g.path([[L,Y(v)],[R,Y(v)]],g.line,u*.08);g.text(Math.round(v),L-u*.5,Y(v)+u*.35,u,g.mut,0,"end")}
 nv.forEach((n,i)=>isN(n)&&g.path([[L,Y(n)],[R,Y(n)]],i?C.d:C.o,u*.18,1));
 d.p.forEach(([m,e],i)=>{const mid=L+gw*(i+.5),hb=Math.min(gw*.28,u*7),a=mid-hb,b=mid+hb,op=!isN(m)||!isN(e)||e>=m;
  if(isN(m)&&isN(e))g.path([[a,Y(m)],[b,Y(e)]],g.mut,u*.3);
  const pt=(v,X,c,up)=>{if(!isN(v))return;g.dot(X,Y(v),u*.42,c);const t=f1(v),tb=g.w(t,z,1)*1.04,yy=up?Y(v)-u*.85:Y(v)+u*1.65;g.rect(X-tb/2,yy-z*.78,tb,z*.86,g.bg);g.text(t,X,yy,z,g.ink,1,"middle")};
  pt(m,a,C.o,!op);pt(e,b,C.d,op);
  g.text("M",a,B+u*1.5,u,g.mut,0,"middle");g.text("E",b,B+u*1.5,u,g.mut,0,"middle");
  const t=d.x[i];g.text(g.w(t,u)*1.1>gw?"'"+t.slice(2,5)+t.slice(7):t,mid,B+u*2.9,u,g.mut,0,"middle");
  const gr=dif(e,m);if(isN(gr)){const t=sg(gr),tb=g.w(t,z,1)*1.06,gx=mid+u*.55,gy=(Y(m)+Y(e))/2+(op?u*1.05:-u*.35);g.rect(gx-u*.1,gy-z*.8,tb+u*.2,z*.95,g.bg);g.text(t,gx,gy,z,g.mut,1)}})},
bars(g,d,x,y,w,h,u){const y0=legend(g,[...d.s.map(s=>[s.n,s.c]),...(d.s.some(s=>s.ref)?[[d.rn,g.ink,1]]:[]),...(d.sig?[[d.sn,SIG,0]]:[])],x,y+u,w,u)+u*.9,V=d.s.flatMap(s=>s.v).filter(isN);if(!V.length){g.text("Geen gegevens voor deze keuze",x+w/2,y+h/2,u*1.2,g.mut,0,"middle");return}
 const m=Math.max(...V,...d.s.map(s=>s.ref||0),d.sig||0),st=m>.5?.2:.1,hi=Math.min(1,Math.ceil(m/st+.15)*st),L=x+u*3.2,R=x+w,B=y+h-u*2,Y=v=>B-(B-y0)*v/hi,gw=(R-L)/d.x.length,bw=Math.min(gw*.8/d.s.length,u*5);
 for(let v=0;v<=hi+1e-9;v+=st){g.path([[L,Y(v)],[R,Y(v)]],g.line,u*.08);g.text(pc(v),L-u*.5,Y(v)+u*.35,u,g.mut,0,"end")}
 const kort=g.w(d.x[0],u)*1.1>gw;
 d.x.forEach((t,i)=>{const X=L+gw*(i+.5)-bw*d.s.length/2;d.s.forEach((s,q)=>{const v=s.v[i];if(!isN(v))return;const a=X+q*bw;g.rect(a+bw*.04,Y(v),bw*.92,B-Y(v),s.c);if(s.ref)g.path([[a-bw*.02,Y(s.ref)],[a+bw*1.02,Y(s.ref)]],g.ink,u*.2,1);});
  g.text(kort?"'"+t.slice(2,5)+t.slice(7):t,L+gw*(i+.5),B+u*1.6,u,g.mut,0,"middle")});
 if(d.sig)g.path([[L,Y(d.sig)],[R,Y(d.sig)]],SIG,u*.2)},
line(g,d,x,y,w,h,u){const all=d.s.flatMap(s=>s.v).filter(isN);let y0=legend(g,d.s.map(s=>[s.n,s.c,s.dash||0]),x,y+u,w,u)+u*1.2;if(!all.length){g.text("Geen gegevens voor deze keuze",x+w/2,y+h/2,u*1.2,g.mut,0,"middle");return}
 let lo=Math.min(...all),hi=Math.max(...all);const k=d.pct?100:1,sp=Math.max((hi-lo)*k,d.pct?20:8),st=([1,2,5,10,20,25,50,100,200].find(s=>sp/s<=4.5)||500)/k;lo=Math.floor((lo-st*.35)/st)*st;hi=Math.ceil((hi+st*.35)/st)*st;if(d.pct)lo=Math.max(0,lo);
 const L=x+u*3.2,R=x+w-u*2.2,B=y+h-u*2,X=i=>L+u*2+(R-L-u*2)*(d.x.length>1?i/(d.x.length-1):.5),Y=v=>B-(B-y0)*(v-lo)/(hi-lo);
 for(let v=lo;v<=hi+st/2;v+=st){g.path([[L,Y(v)],[R+u*1.5,Y(v)]],g.line,u*.08);g.text(d.pct?pc(v):Math.round(v),L-u*.5,Y(v)+u*.35,u,g.mut,0,"end")}
 const room=(R-L)/d.x.length,long=Math.max(...d.x.map(t=>g.w(t,u)))*1.1>room;
 d.x.forEach((t,i)=>g.text(long&&/^\d{4}-/.test(t)?"'"+t.slice(2,5)+t.slice(7):t,X(i),B+u*1.6,long&&!/^\d/.test(t)&&room<u*3.4?u*.82:u,g.mut,0,"middle"));
 for(const s of[...d.s].reverse()){if(s.vol){g.path([[L,Y(s.v[0])],[R+u*1.5,Y(s.v[0])]],s.c,u*.18,1);continue}let p=[];const fl=()=>{if(p.length>1)g.path(p,s.c,u*(s.dash?.16:.24),s.dash);p=[]};s.v.forEach((v,i)=>isN(v)?p.push([X(i),Y(v)]):fl());fl();if(!s.dash)s.v.forEach((v,i)=>isN(v)&&g.dot(X(i),Y(v),u*.36,s.c));if(s.lab)s.v.forEach((v,i)=>{if(!isN(v))return;const t=f1(v),z=room<u*3.4?u*.82:u,yy=s.lab<0?Y(v)+u*1.6:Y(v)-u*.85,tb=g.w(t,z,1)*1.04;if(d.s.length>1)g.rect(X(i)-tb/2,yy-z*.78,tb,z*.86,g.bg);g.text(t,X(i),yy,z,g.ink,1,"middle")})}},
stack(g,d,x,y,w,h,u){const lw=Math.max(u*5,Math.max(...d.l.map(t=>g.w(t,u,1)))*1.08+u*.8),L=x+lw,W=w-lw,rs=[],lb=d.mk.map(([p,t])=>{const X=L+W*p,q=g.w(t,u*.95,1)*1.06,a=Math.min(Math.max(X-q/2,x),x+w-q);let k=rs.findIndex(r=>r.every(o=>a>o[1]+u*.6||a+q<o[0]-u*.6));if(k<0)k=rs.push([])-1;rs[k].push([a,a+q]);return{X,t,m:a+q/2,k}});const y0=legend(g,[...d.n.map((n,i)=>[n,d.c[i]]),...(d.rk?.some(q=>q.length)?[[d.rn,g.ink,1]]:[])],x,y+u,w,u)+u*(rs.length?.8+1.3*rs.length:.6),per=d.per||1,gp=per>1?.45:0,rh=(y+h-y0)/(d.l.length+(Math.ceil(d.l.length/per)-1)*gp),b=rh*(per>1?.86:.74);
 d.v.forEach((v,i)=>{const Y=y0+(i+Math.floor(i/per)*gp)*rh;g.text(d.l[i],x,Y+b/2+u*.35,u,g.ink,1);if(!isN(v[0])){g.text("geen gegevens",L,Y+b/2+u*.35,u,g.mut);return}let a=L;v.forEach((p,q)=>{const s=W*p;g.rect(a,Y,s,b,d.c[q]);if(s>u*2.4){let z=a+s/2;for(const q2 of[...d.mk.map(q=>q[0]),...(d.rk?.[i]||[])]){const e=L+W*q2,o=u*1.5;if(Math.abs(z-e)<o)z=z<=e&&e-o>a+u*1.1||e+o>a+s-u*1.1?e-o:e+o}if(z>a+u*.9&&z<a+s-u*.9)g.text(pc(p),z,Y+b/2+u*.35,u,d.c[q]===C.d?"#ffffff":"#12302f",0,"middle")}a+=s});for(const q of d.rk?.[i]||[])g.path([[L+W*q,Y-rh*.1],[L+W*q,Y+b+rh*.1]],g.ink,u*.2,1)});
 lb.forEach(({X,t,m,k})=>{const Y=y0-u*.7-(rs.length-1-k)*u*1.3;g.path([[X,y0-u*.4],[X,y+h-rh*.2]],g.ink,u*.15,1);g.text(t,m,Y,u*.95,g.ink,1,"middle")})}
};
// ---------- A4 ----------
const wrap=(g,t,w,s,b)=>{const o=[];let l="";for(const q of t.split(" ")){const n=l?l+" "+q:q;if(g.w(n,s,b)>w&&l){o.push(l);l=q}else l=n}return o.concat(l)};
const fit=(g,t,w,s,b)=>Math.min(s,s*w/g.w(t,s,b));
// past de grafiekhoogte aan zodat elke analyse op één A4 blijft
function page(g,m,nr,tot){const nul=()=>{},e=sheet({rect:nul,path:nul,dot:nul,tri:nul,img:nul,text:nul,w:(...a)=>g.w(...a)},m,nr,tot,0);return sheet(g,m,nr,tot,Math.max(0,e-8.2-281)/(m.parts.length||1))}
function sheet(g,m,nr,tot,cut){const X=14,W=182;let y=12;logo(g,X,y,15);g.text("Groepskompas",X+19,y+6.5,5.4,C.d,1);g.text("Groepsresultaten in één oogopslag",X+19,y+12,3.6,g.mut);
 schoolHead(g,X+W,y);
 y+=18.5;g.rect(X,y,W,.8,C.o);y+=9;g.text(m.title,X,y,6.6,g.ink,1);y+=5.4;g.text(m.sub,X,y,3.8,g.mut);y+=6;
 for(const l of wrap(g,m.lead,W,3.7)){g.text(l,X,y,3.7,g.ink);y+=4.9}y+=m.kpi.length?1:5;
 if(m.kpi.length){const kw=W/m.kpi.length;m.kpi.forEach((k,i)=>{const a=X+i*kw;g.rect(a,y,kw-3,18,k[3]=="ok"?"#dcf2e4":k[3]=="no"?"#fbe0dd":C.s,1.5);const I=kw-8;g.text(k[0],a+3,y+4.6,fit(g,k[0],I,2.8),g.mut);g.text(k[1],a+3,y+11.4,6,k[3]=="ok"?"#14663a":k[3]=="no"?"#a32a1e":g.ink,1);k[2]&&g.text(k[2],a+3,y+15.8,fit(g,k[2],I,2.6),g.mut)});y+=24.5}
 for(const p of m.parts){g.text(p.h,X,y,4.2,C.d,1);y+=2.5;CH[p.chart.k](g,p.chart,X,y,W,p.h1-cut,2.7);y+=p.h1-cut+3;if(p.chart2){y+=2;g.text(p.chart2.h,X,y,4.2,C.d,1);y+=2.5;CH[p.chart2.k](g,p.chart2,X,y,W,p.h2,2.7);y+=p.h2+3}
  const n=p.head.length,f=p.f||(p.head[1]=="Schooljaar"?27:20),cw=(W-f)/(n-1),cs=Math.min(2.7,cw*.26),hd=p.head.map((t,i)=>i&&cw<10&&t=="Schooljaar"?"Jaar":t),cx=i=>i?X+f+cw*i-1.2:X+1,z0=Math.min(2.35,...hd.slice(1).flatMap(t=>t.split(" ")).map(t=>fit(g,t,cw-1.7,2.35,1))),hs=hd.map((t,i)=>wrap(g,t,(i?cw:f)-1.6,z0,1)),hh=Math.max(...hs.map(a=>a.length))*2.8+1.4;
  hs.forEach((a,i)=>a.forEach((t,q)=>g.text(t,cx(i),y+hh-1.6-(a.length-1-q)*2.8,z0,g.mut,1,i?"end":"start")));y+=hh;g.rect(X,y-.3,W,.4,C.d);
  for(const r of p.rows){const H=5.1;if(r.tot)g.rect(X,y,W,.35,C.d);r.c.forEach((k,i)=>{const z=k.s;if(z=="ok"||z=="no"){g.rect(X+f+cw*(i-1)+.3,y+.4,cw-.6,H-.7,z=="ok"?"#dcf2e4":"#fbe0dd",.6);const a=X+f+cw*(i-1)+1.1,b=y+H/2+.1,col=z=="ok"?"#14663a":"#a32a1e";z=="ok"?g.path([[a,b],[a+.5,b+.6],[a+1.4,b-.7]],col,.28):(g.path([[a,b-.6],[a+1.2,b+.6]],col,.28),g.path([[a,b+.6],[a+1.2,b-.6]],col,.28))}
   g.text(i&&cw<12?k.t.replace(/^\d\d(\d\d)-\d\d(\d\d)$/,"$1-$2"):k.t,cx(i),y+3.5,i?(z=="ok"||z=="no"?fit(g,k.t,cw-4.1,cs,1):cs):2.7,z=="ok"||z=="up"?"#14663a":z=="no"||z=="dn"?"#a32a1e":g.ink,r.tot||z=="ok"||z=="no"||!i,i?"end":"start")});y+=H;g.rect(X,y-.05,W,.12,g.line)}
  y+=3.6;if(p.note)for(const l of wrap(g,p.note,W,2.6)){g.text(l,X,y,2.6,g.mut);y+=3.4}y+=4.6}
 g.rect(X,284,W,.2,g.line);g.text("Groen met vinkje: norm behaald. Rood met kruisje: norm niet behaald. Gemaakt met Groepskompas.",X,288.5,2.6,g.mut);g.text(`Pagina ${nr} van ${tot}`,X+W,288.5,2.6,g.mut,0,"end");return y}
const FN={school:"School",groep:"Groep",cohort:"Cohort",ref:"Referentieniveaus"};
const models=w=>w=="alles"?rapModels():models0(w),models0=w=>(w=="alles"?["school","groep","cohort",...(S.k.vak===DMT?[]:["ref"])]:[w]).flatMap(k=>{const m=M[k]();return k!="school"?[m]:[{...m,lead:m.lead1,parts:[m.parts[0]]},{...m,title:"Schoolanalyse: de groepen",lead:m.lead2||m.lead1,kpi:[],parts:[m.parts[1]]}]});
const fname=w=>{const k=S.k,p=w=="alles"?"rapport "+k.jaar:w=="groep"?"groep "+k.gr:w=="cohort"?"cohort "+k.coh:FN[w]+" "+k.jaar;return`Groepskompas ${p} ${k.vak}${w=="cohort"?"":w=="school"&&k.mb||w=="groep"&&k.gb?" Midden en eind":" "+k.met}.pdf`.replace(/[()]/g,"").replace(/ /g,"_")};
function makePdf(w){return printSync(()=>makePdf0(w))}
function makePdf0(w){const d=new window.jspdf.jsPDF({unit:"mm",format:"a4"}),ms=models(w);d.setProperties({title:"Groepskompas"});ms.forEach((m,i)=>{if(i)d.addPage();page(pdfCtx(d),m,i+1,ms.length)});return d}
const $=i=>document.getElementById(i);let cur="school",dl,dlReady=window.claude?.use?window.claude.use("downloads").then(x=>dl=x,()=>dl=null):null;
function preview(w,t){return printSync(()=>preview0(w,t))}
function preview0(w,t=""){cur=w;const ms=models(w);$("msg").textContent=t;$("pages").innerHTML=ms.map((m,i)=>{const g=svgCtx("#12302f","#4c6867","#d3e4e3");page(g,m,i+1,ms.length);return`<svg viewBox="0 0 210 297" font-family="Helvetica,Arial,sans-serif" role="img" aria-label="Pagina ${i+1}: ${esc(m.title)}">${g.o}</svg>`}).join("");if(!$("dlg").open)$("dlg").showModal()}
async function exp(w){const say=t=>$("dlg").open?$("msg").textContent=t:preview(w,t);
 if(!window.jspdf)return say("De PDF-module is niet geladen. Controleer de internetverbinding en laad de pagina opnieuw.");
 const data=makePdf(w).output("blob"),filename=fname(w);logEv("rapport-pdf",w=="alles"?rapRec():null);
 if(!dlReady){const a=document.createElement("a");a.href=URL.createObjectURL(data);a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5e3);return}
 if(dl===undefined){say("PDF wordt klaargezet…");await dlReady}
 if(!dl)return say("Opslaan kan niet in deze weergave. Open de link terwijl je bent ingelogd bij Claude, of gebruik het losse HTML-bestand.");
 try{await dl.save({filename,data});if($("dlg").open)$("msg").textContent="PDF opgeslagen."}catch(e){say("De PDF is niet opgeslagen. Probeer het nog eens met de knop Download PDF.")}}
// ---------- schermen ----------
const TABS=[["start","Start"],["school","School"],["groep","Groep door de jaren"],["cohort","Cohort"],["dwars","Dwarsdoorsnede"],["ref","Referentieniveaus"],["invoer","Invoer"],["normen","Normen en bespreking"],["instellingen","Instellingen"]].filter(t=>CAN_EDIT||!["invoer","instellingen","normen"].includes(t[0])).concat(IS_ADMIN?[["team","Team"]]:[],[["account","Account en privacy"]]);
const HASH={ref:"referentieniveaus",instellingen:"instellingen",normen:"normen",account:"account",dwars:"dwarsdoorsnede"},h2t=h=>TABS.find(t=>(HASH[t[0]]||t[0])==h)?.[0]||"start";
let tab=h2t(location.hash.slice(1));
const sel=(k,l,o)=>`<label>${l}<select id="s-${k}" data-k="${k}">${o.map(([v,t])=>`<option value="${esc(v)}"${String(S.k[k])==String(v)?" selected":""}>${esc(t)}</option>`).join("")}</select></label>`;
const same=a=>a.map(x=>[x,x]),metB=(k,b)=>{S.k[k]=S.k[b]?"beide":S.k.met;return sel(k,"Meting",[...same(MET),["beide","Midden en eind"]])},PK={vak:()=>sel("vak","Vakgebied",same(VAK)),met:()=>sel("met","Meting",same(MET)),metS:()=>metB("metS","mb"),metG:()=>metB("metG","gb"),nj:()=>sel("nj","Vergelijk met voorgaande",[1,2,3,4,5,6,7,8,9,10].map(n=>[n,n==1?"1 schooljaar":n+" schooljaren"])),jaar:()=>sel("jaar","Schooljaar",same(JAREN)),gr:()=>sel("gr","Groep",GR.map(g=>[g,"Groep "+g])),coh:()=>sel("coh","Uitstroom groep 8 in",same(COH))};
const pick=a=>`<div class="pick">${a.map(k=>PK[k]()).join("")}</div>`,PICK={school:["vak","metS","jaar","nj"],groep:["vak","metG","gr","jaar","nj"],cohort:["vak","coh"],ref:["vak","met","jaar","nj"]};
const cls=s=>s=="ok"||s=="no"?` class="${s}"`:s=="up"?' style="color:var(--ok)"':s=="dn"?' style="color:var(--no)"':"";
const acts=w=>`<div class="acts"><button class="btn p" data-x="${w}">Download PDF (A4)</button>${w=="groep"?`<button class="btn p" data-ga="one">Groepsanalyse met bespreekvragen (PDF)</button>`:""}<button class="btn" data-v="${w}">Voorbeeld</button></div>`;
let charts=[];
const kort=k=>{const n=Math.max(0,JAREN.indexOf(S.k.jaar)-FJ());return k=="school"||k=="ref"?n<S.k.nj?`<p class="note" style="margin-top:-14px">Vóór ${S.k.jaar} ${n==1?"staat er 1 schooljaar":`staan er ${n||"geen"} schooljaren`} in de gegevens.</p>`:"":""};
function analyse(k){const m=M[k]();charts=m.parts.flatMap(p=>p.chart2?[p.chart,p.chart2]:[p.chart]);const svg=(q,h)=>`<svg class="chart" data-c="${charts.indexOf(q)}" role="img" aria-label="${esc(h)}; de cijfers staan in de tabel hieronder"></svg>`;
 return`<div class="head"><div><h1>${esc(m.title)}</h1><p class="lead">${esc(m.lead)}</p></div>${m.parts.length?acts(k):""}</div>${pick(PICK[k])}${kort(k)}${k=="ref"?"":`<p class="note" style="margin-top:-14px">Getoetst aan de eigen normen van de school. <a href="#normen" style="color:var(--link)">Normen kiezen of aanpassen</a></p>`}`+(m.kpi.length?`<div class="kpi">${m.kpi.map(x=>`<div><span>${esc(x[0])}</span><b${cls(x[3])}>${esc(x[1])}</b><small>${esc(x[2])}</small></div>`).join("")}</div>`:"")+
 m.parts.map(p=>`<section><h2>${esc(p.h)}</h2>${svg(p.chart,p.h)}${p.chart2?`<h2 style="margin-top:14px">${esc(p.chart2.h)}</h2>${svg(p.chart2,p.chart2.h)}`:""}<div class="scroll"><table><thead><tr>${p.head.map(t=>`<th>${esc(t)}</th>`).join("")}</tr></thead><tbody>${p.rows.map(r=>`<tr${r.tot?' class="tot"':""}>${r.c.map(q=>`<td${cls(q.s)}>${esc(q.t)}</td>`).join("")}</tr>`).join("")}</tbody></table></div><p class="note">${esc(p.note)}</p></section>`).join("")}
function start(){const{met:m,jaar:j}=S.k;let ok=0,n=0;const GS=GR,rows=VAK.map(v=>`<tr><td>${v}</td>${GS.map(g=>{const mm=g==8?"Midden":m,a=agg({j,m:mm,v,g}).vs,t=tVS(a,nVS(v,mm,g));if(t&&g<8){n++;ok+=t=="ok"}return`<td class="${t}"><button data-go="${esc(v)}|${g}" aria-label="${v}, groep ${g}: ${f1(a)}${t?t=="ok"?", norm behaald":", norm niet behaald":""}">${f1(a)}${t?t=="ok"?" ✓":" ✗":""}</button></td>`}).join("")}</tr>`).join("");
 const L=[["school","School","Het schoolgemiddelde door de jaren en alle groepen van één schooljaar naast elkaar."],["groep","Groep door de jaren","Eén jaargroep vergelijken met dezelfde groep in eerdere jaren."],["cohort","Cohort","Dezelfde leerlingen volgen van groep 3 tot en met groep 8."],["ref","Referentieniveaus","Groep 6, 7 en 8: percentage 1F en 2F/1S tegen de eigen doelen en de landelijke ambitie."]];
 return`<div class="head"><div><h1>${n?`${ok} van de ${n} groepsresultaten halen de norm`:"Nog geen resultaten om te toetsen"}</h1><p class="lead">${esc(S.i.school)}, ${gem(m)}meting ${j}. Gemiddelde vaardigheidsscore per vak en groep. Klik op een vakje voor de groep door de jaren.${n?"":CAN_EDIT?" Vul eerst resultaten in bij Invoer, of laad daar voorbeeldgegevens om de app te verkennen.":" Er zijn voor dit schooljaar nog geen resultaten ingevuld."}</p></div><div class="acts"><button class="btn p" data-x="alles">Download volledig rapport (PDF)</button><button class="btn p" data-ppt="1">Teambespreking (PowerPoint)</button><button class="btn p" data-ga="all">Groepsanalyses (PDF)</button><button class="btn" data-v="alles">Voorbeeld</button></div></div>${pick(["met","jaar"])}<div class="scroll"><table class="mx"><thead><tr><th>Vak</th>${GS.map(g=>`<th>Gr ${g}${g==8?" (B8)":""}</th>`).join("")}</tr></thead><tbody>${rows}</tbody></table></div><p class="note">Groep 8 toont de begintoets (B8) en telt niet mee in het aantal bovenaan. Het rapport en de PowerPoint gaan over ${esc(S.k.vak)}, ${gem(m)}meting ${j}. Kies op een analysetabblad een ander vak, een andere groep of een ander cohort.</p><div class="go">${L.map(x=>`<a href="#${HASH[x[0]]||x[0]}"><b>${x[1]}</b>${x[2]}</a>`).join("")}</div>`}
const uitleg=z=>`Groen als het percentage leerlingen op niveau ${lN(z)} ${z.r=="min"?"gelijk is aan de norm of hoger":"gelijk is aan de norm of lager"}.`;
const lln=n=>n+(n==1?" leerling":" leerlingen"),verschil=(wat,s,n)=>`Bij ${wat} ${lln(Math.abs(s-n))} te ${s>n?"veel":"weinig"} (${s} ingevuld, ${n} getoetst)`;
const xv=(wat,s,r)=>`Bij ${wat} ${lln(Math.abs(s-r[4]))} te ${s>r[4]?"veel":"weinig"}: ${s} ingevuld, ${xNoem(r)}`;
const ctrl=r=>{const s=r.slice(5,10).reduce((a,b)=>a+(b||0),0),q=r.slice(11,14),t=q.reduce((a,b)=>a+(b||0),0);if(!isN(r[4]))return s||q.some(isN)||isN(r[10])||xOf(r)?["no","Klopt niet","Vul het aantal leerlingen in de groep in."]:["",""];return s!==r[4]?["no","Klopt niet",xv("de niveaus",s,r)+". Pas het aantal leerlingen of de niveaus aan."]:q.some(isN)&&t!==r[4]?["no","Klopt niet",xv("de referentieniveaus",t,r)+". Pas de referentieniveaus aan."]:["ok","Klopt"]};
const inp=(id,v,l,o="")=>`<input id="${id}" inputmode="decimal" aria-label="${esc(l)}" value="${v==null?"":String(v).replace(".",",")}" ${o}>`;
const HI=["Aantal lln",...NIV,"Gem. VS","Nog niet 1F","1F","2F / 1S"];
function invoer(){const{vak,met,jaar}=S.k;return`<div class="head"><div><h1>Resultaten invoeren</h1><p class="lead">Vul per groep de aantallen en de gemiddelde vaardigheidsscore uit ${lvsN()} in. Alles wordt automatisch opgeslagen. Vul alleen groepsgegevens in, nooit namen of andere gegevens van leerlingen.</p></div><div class="acts"><button class="btn p" data-vs="1">Opslaan</button><button class="btn" id="reset">Voorbeeldgegevens laden</button><button class="btn danger" id="wipe">Alle resultaten wissen</button></div></div>${pick(["jaar","met","vak"])}${wieLaatst()}${parHint()}<div class="scroll"><table><thead><tr><th>Groep</th>${HX.map(h=>`<th>${h}</th>`).join("")}<th>Controle</th></tr></thead><tbody>${S.d.map((r,i)=>r[0]==jaar&&r[1]==met&&r[2]==vak&&!(r[3]==8&&met=="Eind")?npar(jaar,r[3])>1?parRows(r,i):`<tr><td><b>${r[3]==8?"Groep 8<br>begintoets (B8)":"Groep "+r[3]}</b></td>${xCells("d",i,r,`Groep ${r[3]}`)}${HI.map((h,q)=>q?`<td>${inp(`i-${i}-${q+4}`,r[q+4],`Groep ${r[3]}, ${h}`,q>6&&(r[3]<REFV||vak==DMT)?"disabled":`data-i="${i}" data-q="${q+4}"`)}</td>`:"").join("")}<td><span class="tag ${ctrl(r)[0]}" id="c-${i}">${ctrl(r)[1]}</span></td></tr><tr class="fout" id="f-${i}"${ctrl(r)[2]?"":" hidden"}><td colspan="${HI.length+3}">${ctrl(r)[2]||""}</td></tr>`:"").join("")}</tbody></table></div>${xUitleg}<p class="note">Niveau I is het hoogst, niveau V het laagst. Referentieniveaus gelden vanaf groep 6 en niet voor technisch lezen. Groep 8 maakt alleen de begintoets (B8): vul die in bij de middenmeting.</p>${versies()}`}
function inst(P){const p=x=>x?Math.round(x*100):null;if(P==1)return`<div class="head"><div><h1>Instellingen</h1><p class="lead">Abonnement, groepen, toetssysteem en huisstijl van de school. Wijzigingen gelden voor iedereen van de school. Team en Account en privacy vind je in het menu onder Instellingen.</p></div></div>${IS_ADMIN?aboHtml():""}${parBox()}${toetsen()}${huisstijl()}`;return`<div class="head"><div><h1>Normen en bespreking</h1><p class="lead">Een nieuwe school begint met voorbeeldnormen. Pas ze aan naar de eigen schoolnormen; een leeg vak wordt niet getoetst. Wijzigingen gelden voor iedereen van de school.</p></div><div class="acts"><button class="btn" id="reseti">Voorbeeldnormen terugzetten</button></div></div>
<section id="nn"><h2>Niveaunormen</h2><p>Kies zelf welke niveaus de school normeert. Je kunt tot vier normen naast elkaar gebruiken; elke norm krijgt een eigen kolom in de tabellen en het PDF-rapport.</p>
${S.i.nn.map((z,k)=>{const leeg=VAK.every(v=>z.p[v].every(x=>x==null));return`<div class="norm"><div class="nh"><label>Van niveau<select id="na-${k}" data-nk="${k}" data-f="a">${[1,2,3,4,5].map(n=>`<option${n==z.a?" selected":""}>${n}</option>`).join("")}</select></label><label>tot en met niveau<select id="nb-${k}" data-nk="${k}" data-f="b">${[1,2,3,4,5].filter(n=>n>=z.a).map(n=>`<option${n==z.b?" selected":""}>${n}</option>`).join("")}</select></label><label>Norm is<select id="nr-${k}" data-nk="${k}" data-f="r"><option value="min"${z.r=="min"?" selected":""}>minimaal</option><option value="max"${z.r=="max"?" selected":""}>maximaal</option></select></label><label>Alles invullen met (%)<input id="nf-${k}" data-fill="${k}" inputmode="numeric" placeholder="bijv. 40"></label><button class="btn" data-del="${k}">Verwijderen</button></div>
<p id="nt-${k}"${leeg?' style="color:var(--no);font-weight:600"':' class="note"'}>${leeg?"Vul nog een percentage in; tot die tijd wordt deze norm niet getoetst.":uitleg(z)}</p>
<div class="scroll"><table><thead><tr><th>Norm in %</th>${GR.map(g=>`<th>Groep ${g}</th>`).join("")}<th>School</th></tr></thead><tbody>${VAK.map((v,a)=>`<tr><td>${v}</td>${z.p[v].map((x,q)=>`<td>${inp(`p-${k}-${a}-${q}`,p(x),`Niveau ${lN(z)}, ${v}, ${GR[q]?"groep "+GR[q]:"school"}`,`data-pk="${k}" data-p="${esc(v)}" data-q="${q}"`)}</td>`).join("")}</tr>`).join("")}</tbody></table></div></div>`}).join("")||`<p class="note">Er zijn geen niveaunormen. De tabellen tonen alleen de verdeling over de niveaus.</p>`}
${S.i.nn.length<4?`<div class="acts"><span style="align-self:center;font-weight:600">Norm toevoegen:</span>${[[1,2],[1,3],[1,4],[4,5]].filter(([a,b])=>!S.i.nn.some(z=>z.a==a&&z.b==b)).map(([a,b])=>`<button class="btn" data-add="${a}${b}">Niveau ${lN({a,b})}</button>`).join("")}<button class="btn" data-add="0">Andere combinatie</button></div>`:""}</section>
<section><h2>Norm: minimale gemiddelde vaardigheidsscore (schaal van ${lvsK()})</h2>${lvs()!="cito"&&vsNul(S.i.vs)?`<p class="note">Nog geen normen ingevuld. Vul de normen voor de vaardigheidsscore van ${lvsK()} in; tot die tijd toetst Groepskompas alleen de niveaus en referentieniveaus.</p>`:""}<div class="scroll"><table><thead><tr><th>Vak en meting</th>${GR.map(g=>`<th>Groep ${g}</th>`).join("")}<th>School</th></tr></thead><tbody>${Object.entries(S.i.vs).map(([k,r],a)=>`<tr><td>${esc(k.replace("|",", ").toLowerCase().replace(/^./,x=>x.toUpperCase()).replace("dmt","DMT"))}</td>${r.map((x,q)=>`<td>${q==5&&k.endsWith("|Eind")?"–":inp(`v-${a}-${q}`,x,k+(GR[q]?" groep "+GR[q]:" school"),`data-n="${esc(k)}" data-q="${q}"`)}</td>`).join("")}</tr>`).join("")}</tbody></table></div><p class="note">De kolom School is de norm voor het schoolgemiddelde. Bij groep 8 geldt de middennorm voor de begintoets (B8); groep 8 heeft geen eindmeting. Groep 8 telt niet mee in het schoolgemiddelde; het voorbeeld voor de schoolnorm is daarom het gemiddelde van de groepsnormen van groep 3 t/m 7.</p></section>
<section><h2>Referentieniveaus: landelijke ambitie en eigen doelen (%)</h2><p><b>Landelijke ambitie aan het einde van groep 8</b> (vast, voor alle scholen): <b>85%</b> van de leerlingen 1F of hoger en <b>65%</b> 1S/2F. Deze lijn staat in alle grafieken.</p><p>Vul hieronder de eigen doelen van je school in. Begin bij groep 8 (liefst ambitieuzer dan de landelijke ambitie) en reken terug naar groep 7 en 6, zodat je ziet of de leerlingen op koers liggen.</p><div class="scroll"><table><thead><tr><th>Vak</th>${GR.filter(g=>g>=REFV).flatMap(g=>["1F of hoger","2F / 1S"].map(t=>`<th>Groep ${g} eigen doel<br>${t}</th>`)).join("")}</tr></thead><tbody>${Object.entries(S.i.sig).map(([v,o],a)=>`<tr><td>${v}</td>${GR.filter(g=>g>=REFV).flatMap(g=>o[g].map((x,q)=>`<td>${inp(`g-${a}-${g}-${q}`,p(x),`${v}, groep ${g}, ${q?"2F/1S":"1F of hoger"}`,`data-g="${esc(v)}" data-h="${g}" data-q="${q}"`)}</td>`)).join("")}</tr>`).join("")}</tbody></table></div><p class="note">2F geldt voor lezen en spelling, 1S voor rekenen. De ingevulde doelen zijn voorbeelden. De inspectie beoordeelt groep 8 op de doorstroomtoets; haar ondergrens voor 1S/2F hangt af van de schoolweging en ligt bij de meeste scholen lager dan de landelijke ambitie.</p></section>${bespreking()}${schoolbespreking()}`}
const draw=()=>document.querySelectorAll("svg[data-c]").forEach(s=>{const d=charts[s.dataset.c],w=s.clientWidth;if(!w||!d)return;const u=w<520?12:14,h=d.k=="paar"?(w<520?290:360):d.k!="stack"?(w<520?250:310):d.l.length*(w<520?36:42)+(w<520?95:70),g=svgCtx("var(--ink)","var(--mut)","var(--line)","var(--bg)");CH[d.k](g,d,0,0,w,h,u);s.setAttribute("viewBox",`0 0 ${w} ${h}`);s.style.height=h+"px";s.innerHTML=g.o});
function show(){if(!LOADED){$("m").innerHTML=`<p class="lead">Gegevens laden…</p>`;return}if(GATE){$("nav").innerHTML="";$("m").innerHTML=GATE();return}if(!TABS.some(t=>t[0]==tab))tab="start";$("nav").innerHTML=navHtml();charts=[];$("m").innerHTML=demoBar()+segHtml()+(tab=="start"?start():tab=="invoer"?invoer():tab=="instellingen"?inst(1):tab=="normen"?inst(2):tab=="team"?team():tab=="account"?account():analyse(tab));draw();afterShow()}
const num=s=>{s=s.trim();if(/^\d\.\d{3}(,\d*)?$/.test(s))s=s.replace(".","");s=s.replace(",",".");if(s==="")return null;const n=+s;return isFinite(n)&&n>=0?n:undefined};
const redo=id=>{save();show();$(id)?.focus()};
$("m").addEventListener("change",e=>{const D=e.target.dataset;
 if(D.nk){const z=S.i.nn[D.nk];z[D.f]=D.f=="r"?e.target.value:+e.target.value;if(z.b<z.a)z.b=z.a;return redo(e.target.id)}
 const k=D.k;if(!k)return;if(k=="metS"||k=="metG"){const b=k=="metS"?"mb":"gb";S.k[b]=e.target.value=="beide";if(!S.k[b])S.k.met=e.target.value;return redo("s-"+k)}S.k[k]=k=="gr"||k=="coh"||k=="nj"?+e.target.value:e.target.value;save();show();$("s-"+k)?.focus()});
$("m").addEventListener("input",e=>{const t=e.target,D=t.dataset;if(!CAN_EDIT||t.closest(".panel"))return;if(t.id=="n-school"){S.i.school=t.value;return save()}
 // direct verwerken zonder opnieuw te tekenen, zodat een klik erna niet verloren gaat
 if(D.fill){const n=num(t.value),bad=n===undefined||n>100;t.style.borderColor=bad?"var(--no)":"";if(bad||n==null)return;const z=S.i.nn[D.fill];for(const v of VAK)z.p[v]=Array(7).fill(n/100);document.querySelectorAll(`[data-pk="${D.fill}"]`).forEach(x=>{x.value=t.value;x.style.borderColor=""});const o=$("nt-"+D.fill);o.className="note";o.style="";o.textContent=uitleg(z);return save()}
 if(D.k||D.q==null)return;const n=num(t.value),bad=n===undefined||(D.p||D.g)&&n>100||D.i&&+D.q!=10&&n!=null&&!Number.isInteger(n);t.setAttribute("aria-invalid",bad);t.style.borderColor=bad?"var(--no)":"";if(bad)return;
 if(D.i){const r=S.d[D.i];r[D.q]=n;const[k,x,l]=ctrl(r),o=$("c-"+D.i);o.className="tag "+k;o.textContent=x;const fo=$("f-"+D.i);if(fo){fo.hidden=!l;fo.firstChild.textContent=l||""}}else if(D.p)S.i.nn[D.pk].p[D.p][D.q]=n&&n/100;else if(D.n)S.i.vs[D.n][D.q]=n;else if(D.g)S.i.sig[D.g][D.h][D.q]=n&&n/100;save()});
$("m").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.x)exp(b.dataset.x);if(b.dataset.v)preview(b.dataset.v);if(b.dataset.go){const[v,g]=b.dataset.go.split("|");S.k.vak=v;S.k.gr=+g;S.k.gb=false;save();location.hash="groep"}
 if(b.dataset.del){S.i.nn.splice(+b.dataset.del,1);redo("nn")}
 if(b.dataset.add){const[a,q]=b.dataset.add=="0"?[2,3]:[...b.dataset.add].map(Number);S.i.nn.push({a,b:q,r:a>=4?"max":"min",p:Object.fromEntries(VAK.map(v=>[v,Array(7).fill(null)]))});redo((b.dataset.add=="0"?"na-":"nf-")+(S.i.nn.length-1))}
 if(b.id=="reset"||b.id=="reseti"||b.id=="wipe"){if(!b.dataset.sure){b.dataset.sure=1;b.textContent=b.id=="reset"?"Dit overschrijft alle resultaten. Klik nogmaals":"Zeker weten? Klik nogmaals";return}
  const doIt=()=>{if(b.id=="reseti"){S.i={...fresh().i,school:S.i.school,kleur:S.i.kleur,lvs:S.i.lvs,par:S.i.par,pg:S.i.pg,gb:S.i.gb,sb:S.i.sb};if(lvs()!="cito")S.i.vs=vsLeeg()}else{S.d=leeg();S.x={};(S.p||[]).forEach(r=>{for(let q=4;q<14;q++)r[q]=null});if(b.id=="wipe")delete S.i.demo;if(b.id=="reset"){const sh=CY-2026,ix=Object.fromEntries(S.d.map((r,i)=>[rkey(r),i]));for(const d of DEMO){const y=+d[0].slice(0,4)+sh,k=[`${y}-${y+1}`,...d.slice(1,4)].join("|");if(k in ix)S.d[ix[k]]=[...S.d[ix[k]].slice(0,4),...d.slice(4)]}S.k.jaar=`${CY-1}-${CY}`}}save();show()};if(b.id=="reseti")doIt();else{clearTimeout(syncT);push().then(()=>api("version_save",{note:b.id=="wipe"?"stand vóór alle resultaten wissen":"stand vóór voorbeeldgegevens laden"})).catch(()=>{}).finally(()=>{VERS=null;doIt()})}}
 if(b.dataset.act)act(b,b.dataset.act)});
$("dclose").onclick=()=>$("dlg").close();$("dsave").onclick=()=>exp(cur);
addEventListener("hashchange",()=>{tab=h2t(location.hash.slice(1));show();scrollTo(0,0)});
{const g=svgCtx();logo(g,0,0,44,1);$("logo").innerHTML=`<svg viewBox="0 0 44 44" role="img" aria-label="Logo Groepskompas">${g.o}</svg>`}
const ro=new ResizeObserver(draw);ro.observe($("m"));
show();queueMicrotask(load);
window.__t={M,models,S:()=>S,makePdf,fname,page,push};
// ---------- online: laden, toestemmingsschermen, team en account ----------
const ROLNAAM={beheerder:"Directie (beheerder)",ib:"Intern begeleider",leerkracht:"Leerkracht"};
const dt=s=>s?new Date(s.replace(" ","T")).toLocaleString("nl-NL",{day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"}):"–";
const say=(id,t,ok)=>{const e=$(id);if(e){e.textContent=t;e.className="out "+(ok?"ok":"no")}};
async function load(){
 try{const d=await api("state");SCHOOL=d.school;S.i=mig(d.settings);applyTheme();setSLogo(d.logo);S.i.school=SCHOOL.name;
  const ix=Object.fromEntries(S.d.map((r,i)=>[rkey(r),i]));for(const r of d.rows){const k=rkey(r);if(k in ix)S.d[ix[k]]=r}S.p=Array.isArray(d.subs)?d.subs:[];S.x=Object.fromEntries((Array.isArray(d.x)?d.x:[]).filter(x=>Array.isArray(x)&&x.length==6).map(x=>[x.slice(0,5).join("|"),+x[5]]));WHO=Object.fromEntries((d.meta||[]).map(m=>[m[0],[m[1],m[2]]]));
  if(!S.d.some(r=>r[0]==S.k.jaar&&isN(r[4]))){const j=[...JAREN].reverse().find(y=>S.d.some(r=>r[0]==y&&isN(r[4])));if(j)S.k.jaar=j}
  snap();LOADED=true;
  // eerst de privacyverklaring (iedereen) en de verwerkersovereenkomst (school), dan pas de app
  GATE=!d.me.privacy_ok?gatePrivacy:!SCHOOL.dpa?gateDpa:null;
  if(!d.settings&&CAN_EDIT&&SCHOOL.dpa){last.i="";save()}
  setSt(GATE?"":CAN_EDIT?"Alles is opgeslagen":"Alleen lezen");show()}
 catch(e){$("m").innerHTML=`<p class="lead">De gegevens konden niet worden geladen: ${esc(e.message)}</p><p><button class="btn" data-act="reload">Opnieuw proberen</button></p>`}}
function gatePrivacy(){return`<div class="gate"><h1>Welkom, ${esc(ME.name)}</h1><p class="lead">Voordat je begint: zo gaat Groepskompas met gegevens om.</p><ul>
<li>Groepskompas bewaart alleen <b>groepsgegevens</b>: aantallen, niveauverdelingen en gemiddelde scores per groep. Geen namen of andere gegevens van leerlingen.</li>
<li>Van jou bewaren we je naam, e-mailadres, rol en een logboek van inloggen en wijzigingen. Dat logboek is nodig voor de beveiliging en wordt na 12 maanden gewist.</li>
<li>De gegevens staan op servers in de Europese Unie en zijn alleen zichtbaar voor collega's van je eigen school. Ook de beheerder van Groepskompas kan de resultaten van je school niet inzien.</li>
<li>Groepskompas gebruikt geen tracking, advertenties of cookies van anderen. Er is alleen een cookie om ingelogd te blijven.</li></ul>
<p>Lees alles in de <a href="privacy.php" target="_blank" rel="noopener">privacyverklaring</a>.</p><p><button class="btn p" data-act="ack">Ik heb het gelezen, verder</button></p></div>`}
function gateDpa(){if(!IS_ADMIN)return`<div class="gate"><h1>Nog even geduld</h1><p class="lead">De directie van ${esc(SCHOOL.name)} moet eerst namens de school de verwerkersovereenkomst accepteren. Daarna kun je Groepskompas gebruiken.</p><p><button class="btn" data-act="reload">Opnieuw controleren</button></p></div>`;
 return`<div class="gate"><h1>Verwerkersovereenkomst</h1><p class="lead">Groepskompas verwerkt gegevens in opdracht van ${esc(SCHOOL.name)}. Daarvoor sluiten de school en NextSeven Enterprises B.V. een verwerkersovereenkomst volgens het model van het Privacyconvenant Onderwijs (versie 4.0).</p>
<ul><li>De school blijft eigenaar van alle gegevens en bepaalt wat ermee gebeurt.</li><li>NextSeven gebruikt de gegevens alleen om Groepskompas te leveren: niet voor andere doelen, niet voor reclame en niet om te verkopen.</li><li>Gegevens blijven in de EU. Een datalek meldt NextSeven binnen 24 uur aan de school.</li><li>Bij opzegging worden alle gegevens binnen 30 dagen verwijderd. De school kan ze vooraf exporteren.</li></ul>
<p><a href="verwerkersovereenkomst.php" target="_blank" rel="noopener">Lees de volledige verwerkersovereenkomst met bijlagen</a>.</p>
<div class="panel"><label>Je naam en functie<input id="dpa-who" autocomplete="off" placeholder="bijv. J. de Vries, directeur"></label>
<label class="check"><input type="checkbox" id="dpa-ok"> Ik ben bevoegd om namens het bevoegd gezag van de school deze verwerkersovereenkomst aan te gaan, of ik heb daarvoor toestemming van het bestuur.</label>
<p><button class="btn p" data-act="dpa">Accepteren namens de school</button> <span id="dpa-out" class="out" aria-live="polite"></span></p></div>
<p class="note">Nog niet bevoegd? Laat het bestuur de overeenkomst eerst lezen; je kunt later terugkomen.</p></div>`}
function team(){if(!TEAM){api("team").then(d=>{TEAM=d;show()},e=>{$("m").innerHTML=`<p class="lead">${esc(e.message)}</p>`});return`<p class="lead">Team laden…</p>`}
 const ro=(sel,id,dis)=>`<select data-urole="${id}" aria-label="Rol"${dis?" disabled":""}>${Object.entries(ROLNAAM).map(([k,v])=>`<option value="${k}"${k==sel?" selected":""}>${v}</option>`).join("")}</select>`;
 return`<div class="head"><div><h1>Team van ${esc(SCHOOL.name)}</h1><p class="lead">Nodig collega's uit en bepaal wat ze mogen. Iedere collega heeft een eigen account; deel nooit een wachtwoord.</p></div></div>
<section class="panel"><h2>Collega uitnodigen</h2><div class="row"><label>E-mailadres<input id="t-email" type="email" autocomplete="off"></label><label>Rol<select id="t-role">${Object.entries(ROLNAAM).map(([k,v])=>`<option value="${k}"${k=="leerkracht"?" selected":""}>${v}</option>`).join("")}</select></label><button class="btn p" data-act="invite">Uitnodigen</button></div><div id="t-out" aria-live="polite"></div>
<div class="note"><b>Wat mag elke rol?</b><br>Directie: alles, ook het team en privacy beheren.<br>Intern begeleider: analyses bekijken, resultaten invoeren en normen instellen.<br>Leerkracht: analyses bekijken en het rapport, de groepsanalyses en de PowerPoint downloaden.<br><br>Een uitnodiging is 7 dagen geldig.</div></section>
<section><h2>Accounts (${TEAM.users.length})</h2><div class="scroll"><table><thead><tr><th>Naam</th><th>E-mail</th><th>Rol</th><th>Laatst ingelogd</th><th>Status</th><th></th></tr></thead><tbody>${TEAM.users.map(x=>{const me=x.id==ME.id;return`<tr><td>${esc(x.name)}${me?" (jij)":""}</td><td>${esc(x.email)}</td><td>${ro(x.role,x.id,me)}</td><td>${dt(x.last_login_at)}</td><td>${+x.active?"Actief":"Geblokkeerd"}</td><td>${me?"":`<button class="btn sm" data-act="toggle" data-id="${x.id}" data-on="${+x.active}">${+x.active?"Blokkeren":"Deblokkeren"}</button> <button class="btn sm" data-act="ulink" data-id="${x.id}">Wachtwoordlink</button> <button class="btn sm danger" data-act="udel" data-id="${x.id}">Verwijderen</button>`}</td></tr>`}).join("")}</tbody></table></div><div id="u-out" aria-live="polite"></div></section>
${TEAM.invites.length?`<section><h2>Openstaande uitnodigingen</h2><div class="scroll"><table><thead><tr><th>E-mail</th><th>Rol</th><th>Geldig tot</th><th></th></tr></thead><tbody>${TEAM.invites.map(x=>`<tr><td>${esc(x.email)}</td><td>${esc(ROLNAAM[x.role]||x.role)}</td><td>${dt(x.expires_at)}</td><td><button class="btn sm" data-act="revoke" data-id="${x.id}">Intrekken</button></td></tr>`).join("")}</tbody></table></div></section>`:""}
<p class="note">Vertrekt een collega? Verwijder het account dan meteen. Zo blijft alleen wie het nodig heeft toegang houden.</p>`}
function account(){return`<div class="head"><div><h1>Account en privacy</h1><p class="lead">${esc(ME.name)} · ${esc(ME.email)} · ${esc(ROLNAAM[ME.role]||ME.role)}</p></div></div>
<section class="panel"><h2>Wachtwoord wijzigen</h2><input type="email" value="${esc(ME.email)}" autocomplete="username" hidden><div class="row"><label>Huidig wachtwoord<input id="pw-old" type="password" autocomplete="current-password"></label><label>Nieuw wachtwoord (minstens 12 tekens)<input id="pw-new" type="password" autocomplete="new-password"></label><label>Nieuw wachtwoord nog een keer<input id="pw-new2" type="password" autocomplete="new-password"></label></div><p><button class="btn p" data-act="pw">Wachtwoord opslaan</button> <span id="pw-out" class="out" aria-live="polite"></span></p><p class="note">Na het wijzigen word je op je andere apparaten uitgelogd.</p></section>
<section><h2>Privacy</h2><p>Groepskompas bewaart alleen groepsgegevens van je school en de accountgegevens van medewerkers. De school is eigenaar van de gegevens; NextSeven Enterprises B.V. verwerkt ze alleen in opdracht van de school. Lees de <a href="privacy.php" target="_blank" rel="noopener">privacyverklaring</a> en de <a href="verwerkersovereenkomst.php" target="_blank" rel="noopener">verwerkersovereenkomst</a>.</p><p class="note">Wil je je gegevens inzien, laten aanpassen of laten verwijderen? Vraag het de directie van je school. Je kunt ook mailen naar ${esc(BOOT.contact)}.</p></section>
${IS_ADMIN?`<section class="panel"><h2>School</h2><div class="row"><label>Naam van de school<input id="s-name" value="${esc(SCHOOL.name)}" maxlength="120"></label><button class="btn" data-act="sname">Naam opslaan</button></div><span id="sn-out" class="out" aria-live="polite"></span>
<p>Verwerkersovereenkomst: ${SCHOOL.dpa?`geaccepteerd op ${dt(SCHOOL.dpa_at)} door ${esc(SCHOOL.dpa_by)} (versie ${esc(SCHOOL.dpa_version)}).`:"nog niet geaccepteerd."}</p></section>
<section class="panel"><h2>Gegevens van de school</h2><p>Download alles wat Groepskompas over je school bewaart: resultaten, normen, accounts en het logboek. Handig voor een verzoek tot inzage of als je stopt.</p><p><a class="btn" href="api.php?a=export" download>Alle gegevens downloaden (JSON)</a> <button class="btn" data-act="log">Logboek bekijken</button></p><div id="log"></div></section>
<section class="panel"><h2>Stoppen met Groepskompas</h2><p>Hiermee verwijder je de hele omgeving van ${esc(SCHOOL.name)}: alle resultaten, normen, accounts en het logboek. Dit kan niet ongedaan worden gemaakt. Download de gegevens eerst als je ze wilt bewaren.</p><div class="row"><label>Typ de schoolnaam<input id="del-name" autocomplete="off"></label><label>Je wachtwoord<input id="del-pw" type="password" autocomplete="current-password"></label><button class="btn danger" data-act="delschool">Alles definitief verwijderen</button></div><span id="del-out" class="out" aria-live="polite"></span></section>`:""}`}
function logTable(){return`<div class="scroll"><table><thead><tr><th>Wanneer</th><th>Wie</th><th>Wat</th><th>Details</th></tr></thead><tbody>${LOG.map(x=>`<tr><td>${dt(x.created_at)}</td><td>${esc(x.name||"–")}</td><td>${esc(x.action)}</td><td>${esc(x.detail)}</td></tr>`).join("")}</tbody></table></div><p class="note">De laatste 200 regels. Het logboek bevat geen resultaten en wordt na 12 maanden automatisch gewist.</p>`}
async function act(b,a){const id=+b.dataset.id,v=i=>($(i)?.value||"").trim();
 try{
  if(a=="reload")return location.reload();
  if(a=="ack"){await api("privacy_ack",{});GATE=!SCHOOL.dpa?gateDpa:null;return show()}
  if(a=="dpa"){if(!$("dpa-ok").checked||v("dpa-who").length<3)return say("dpa-out","Vul je naam en functie in en vink het vakje aan.");await api("dpa",{signatory:v("dpa-who"),authorized:true});location.reload();return}
  if(a=="invite"){const d=await api("invite",{email:v("t-email"),role:$("t-role").value});TEAM=null;show();setTimeout(()=>{$("t-out").innerHTML=`<p class="out ok">${d.mailed?"De uitnodiging is gemaild.":"De mail kon niet worden verstuurd."} Je kunt deze link ook zelf doorsturen:</p><input class="copy" readonly value="${esc(d.link)}">`},60);return}
  if(a=="revoke"){await api("revoke",{id});TEAM=null;return show()}
  if(a=="toggle"){await api("user_update",{id,active:b.dataset.on!="1"});TEAM=null;return show()}
  if(a=="udel"){if(!b.dataset.sure){b.dataset.sure=1;b.textContent="Zeker weten?";return}await api("user_delete",{id});TEAM=null;return show()}
  if(a=="ulink"){const d=await api("user_link",{id});$("u-out").innerHTML=`<p class="out ok">Stuur deze link naar je collega; hiermee kiest die een nieuw wachtwoord (24 uur geldig):</p><input class="copy" readonly value="${esc(d.link)}">`;return}
  if(a=="pw"){if(v("pw-new")!==v("pw-new2"))return say("pw-out","De nieuwe wachtwoorden zijn niet gelijk.");await api("password",{old:$("pw-old").value,new:$("pw-new").value});["pw-old","pw-new","pw-new2"].forEach(i=>$(i).value="");return say("pw-out","Je nieuwe wachtwoord is opgeslagen.",1)}
  if(a=="sname"){await api("school_name",{name:v("s-name")});SCHOOL.name=S.i.school=v("s-name");return say("sn-out","Opgeslagen.",1)}
  if(a=="log"){LOG=(await api("log")).log;$("log").innerHTML=logTable();return}
  if(a=="delschool"){if(!b.dataset.sure){b.dataset.sure=1;b.textContent="Laatste kans: klik nogmaals";return}await api("delete_school",{confirm:v("del-name"),password:$("del-pw").value});location.href="./";return}
 }catch(e){const o={dpa:"dpa-out",pw:"pw-out",sname:"sn-out",delschool:"del-out",ulink:"u-out",udel:"u-out",toggle:"u-out",invite:"t-out"}[a];if(o&&$(o)){$(o).innerHTML="";const p=document.createElement("p");p.className="out no";p.textContent=e.message;$(o).append(p)}else alert(e.message)}}
$("m").addEventListener("change",async e=>{const t=e.target;if(!t.dataset.urole)return;try{await api("user_update",{id:+t.dataset.urole,role:t.value});TEAM=null;show()}catch(err){const o=$("u-out");o.innerHTML="";const p=document.createElement("p");p.className="out no";p.textContent=err.message;o.append(p);TEAM=null;setTimeout(show,2500)}});

// ---------- PowerPoint voor de schoolbespreking (knop: Teambespreking) ----------
// Opbouw: titeldia, alle vakken in één oogopslag, dan per vak een hoofdstuk (scheidingsdia, trend van de school,
// scheidingsdia "groepen vergelijken", groepen naast elkaar, in cijfers, niveaus, groei, dwarsdoorsnede, referentieniveaus,
// groepen door de jaren) en tot slot de vragen van de schoolbespreking. Per onderdeel aan of uit te zetten.
// Tussen de hoofdstukken een scheidingsdia in de stijl van de titeldia. Grafieken door de jaren: alle schooljaren met gegevens, maximaal de laatste 5 (printJaren).
const PX={d:"007c80",t:"00a6a6",l:"9ed9d9",lo:"f9b872",o:"f28c28",ink:"12302f",mut:"4c6867",ok:"1e7a3c",okb:"dcf2e3",no:"b3261e",nob:"fbe0de",line:"d3e4e3",soft:"eaf6f6"};
const NIVC=[PX.d,PX.t,PX.l,PX.lo,PX.o],FONT="Calibri";
function loadPptx(){if(window.PptxGenJS)return Promise.resolve();return new Promise((ok,no)=>{const s=document.createElement("script");s.src="assets/pptxgen.bundle.js";s.onload=ok;s.onerror=()=>no(new Error("De PowerPoint-module kon niet worden geladen."));document.head.append(s)})}
function logoPng(){return new Promise(ok=>{const g=svgCtx();logo(g,0,0,100,1);const img=new Image();img.onload=()=>{const c=document.createElement("canvas");c.width=c.height=200;c.getContext("2d").drawImage(img,0,0,200,200);ok(c.toDataURL("image/png"))};img.onerror=()=>ok(null);img.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${g.o}</svg>`)})}
const r1=x=>isN(x)?Math.round(x*10)/10:null,p0=x=>isN(x)?Math.round(x*1000)/10:null;
async function makePptx(PO={}){
 await loadPptx();Object.assign(PX,{d:C.d.slice(1),t:C.t.slice(1),l:C.l.slice(1),lo:C.lo.slice(1),o:C.o.slice(1),soft:C.s.slice(1)});NIVC.splice(0,5,PX.d,PX.t,PX.l,PX.lo,PX.o);
 const VV=pptVakken(PO),m=MET.includes(PO.met)?PO.met:S.k.met,j=JAREN.includes(PO.jaar)?PO.jaar:S.k.jaar,o={...PPT_DEF,...(PO.o||{})},school=S.i.school||"School",vj=JAREN[JAREN.indexOf(j)-1],W=printJaren(j),LG=GR.filter(g=>g<8),z0=S.i.nn[0];
 const gm=g=>g==8?"Midden":m,gl=g=>g==8?"Groep 8 (B8)":"Groep "+g,mt=gem(m)+"meting";
 const pp=new PptxGenJS();pp.layout="LAYOUT_WIDE";pp.author="Groepskompas";pp.company=school;pp.title=`Schoolbespreking ${mt} ${j}`;
 pp.theme={headFontFace:FONT,bodyFontFace:FONT};
 const LOGO=await logoPng(),foot=`Groepskompas · ${school} · schoolbespreking, ${mt} ${j}`;
 pp.defineSlideMaster({title:"G",background:{color:"FFFFFF"},objects:[{rect:{x:0,y:0,w:13.333,h:.12,fill:{color:PX.d}}},{text:{text:foot,options:{x:.5,y:7.02,w:9,h:.3,fontSize:10,color:PX.mut,fontFace:FONT}}},...(SLOGO?[{image:{data:SLOGO.d,x:12.83-Math.min(.4*SLOGO.r,1.6),y:.24,w:Math.min(.4*SLOGO.r,1.6),h:Math.min(.4*SLOGO.r,1.6)/SLOGO.r}}]:[]),{text:{text:school,options:{x:8.83,y:SLOGO?.24+Math.min(.4*SLOGO.r,1.6)/SLOGO.r+.04:.3,w:4,h:.3,fontSize:11,bold:true,color:PX.ink,fontFace:FONT,align:"right",margin:0}}}],slideNumber:{x:12.3,y:7.02,w:.6,h:.3,fontSize:10,color:PX.mut,fontFace:FONT,align:"right"}});
 const slide=(t,sub)=>{const s=pp.addSlide({masterName:"G"});s.addText(t,{x:.5,y:.3,w:8.6,h:.7,fontSize:28,bold:true,color:PX.ink,fontFace:FONT,fit:"shrink"});if(sub)s.addText(sub,{x:.5,y:.95,w:9.4,h:.45,fontSize:15,color:PX.mut,fontFace:FONT});return s};
 const ax={catAxisLabelFontSize:12,valAxisLabelFontSize:11,catAxisLabelColor:PX.mut,valAxisLabelColor:PX.mut,valGridLine:{color:"E5EEEE",size:.75},catAxisLineShow:false,valAxisLineShow:false,legendFontSize:12,legendColor:PX.ink,legendFontFace:FONT,catAxisLabelFontFace:FONT,valAxisLabelFontFace:FONT};
 const tile=(s,x,y,w,label,val,sub,t)=>{s.addShape(pp.ShapeType.roundRect,{x,y,w,h:1.9,fill:{color:t=="ok"?PX.okb:t=="no"?PX.nob:PX.soft},line:{color:t=="ok"?PX.okb:t=="no"?PX.nob:PX.soft},rectRadius:.12});
  s.addText(label,{x:x+.2,y:y+.15,w:w-.4,h:.4,fontSize:15,color:PX.ink,fontFace:FONT});
  s.addText(val+(t=="ok"?"  ✓":t=="no"?"  ✗":""),{x:x+.2,y:y+.55,w:w-.4,h:.85,fontSize:40,bold:true,color:t=="ok"?PX.ok:t=="no"?PX.no:PX.ink,fontFace:FONT});
  s.addText(sub,{x:x+.2,y:y+1.35,w:w-.4,h:.4,fontSize:12,color:PX.mut,fontFace:FONT})};
 const cell=(t,o={})=>({text:String(t),options:{fontSize:12,fontFace:FONT,color:o.c||PX.ink,bold:!!o.b,fill:o.f?{color:o.f}:undefined,align:o.a||"right",valign:"middle"}});
 const tc=t=>t=="ok"?{c:PX.ok,f:PX.okb}:t=="no"?{c:PX.no,f:PX.nob}:{};
 const mk=t=>t=="ok"?" ✓":t=="no"?" ✗":"";
 // titeldia en scheidingsdia's: Groepskompas links, schoollogo met de schoolnaam eronder rechts
 const datum=new Date().toLocaleDateString("nl-NL",{day:"numeric",month:"long",year:"numeric"});
 const kop=s=>{s.background={color:PX.d};if(LOGO)s.addImage({data:LOGO,x:.7,y:.7,w:1.1,h:1.1});
  s.addText("Groepskompas",{x:2,y:.8,w:5.5,h:.5,fontSize:20,bold:true,color:"FFFFFF",fontFace:FONT});s.addText("Groepsresultaten in één oogopslag",{x:2,y:1.25,w:5.5,h:.4,fontSize:14,color:"DDF2F2",fontFace:FONT});
  let y=.75;if(SLOGO){const h=.95,w=Math.min(h*SLOGO.r,2.85),hh=w/SLOGO.r;s.addShape("roundRect",{x:12.63-w-.3,y:.55,w:w+.3,h:hh+.3,fill:{color:"FFFFFF"},line:{color:"FFFFFF"},rectRadius:.1});s.addImage({data:SLOGO.d,x:12.63-w-.15,y:.7,w,h:hh});y=.55+hh+.4}
  s.addText(school,{x:7.6,y,w:5.03,h:.45,fontSize:18,bold:true,color:"FFFFFF",fontFace:FONT,align:"right",margin:0})};
 // scheidingsdia in de stijl van de titeldia
 const sepS=(boven,titel,sub,onder)=>{const s=pp.addSlide();kop(s);
  s.addText(boven,{x:.7,y:2.75,w:12,h:.5,fontSize:18,color:"DDF2F2",fontFace:FONT});
  s.addText(titel,{x:.7,y:3.25,w:11.9,h:1.5,fontSize:38,bold:true,color:"FFFFFF",fontFace:FONT,valign:"top",fit:"shrink"});
  if(sub)s.addText(sub,{x:.7,y:4.85,w:11.9,h:.9,fontSize:20,color:"FFFFFF",fontFace:FONT,valign:"top"});
  s.addText(onder,{x:.7,y:6.4,w:12,h:.4,fontSize:14,color:"DDF2F2",fontFace:FONT})};
 const NV=VV.length+(o.vragen?1:0),sepV=()=>{if(NV>1)sepS(`Deel ${NV} van ${NV}`,"Bespreekvragen","Van data naar morgen in de klas: wat zien we, wat verklaart het en wat doen we?",`${mt} ${j} · ${datum}`)};
 // 1. titel
 {const s=pp.addSlide();kop(s);
  s.addText("Schoolbespreking",{x:.7,y:2.7,w:12,h:1.1,fontSize:48,bold:true,color:"FFFFFF",fontFace:FONT});
  s.addText(`${m}meting ${j}`,{x:.7,y:3.8,w:12,h:.6,fontSize:26,color:"FFFFFF",fontFace:FONT});
  s.addText("In deze bespreking: "+[...VV,...(o.vragen?["bespreekvragen"]:[])].map((x,i)=>`${i+1}. ${x}`).join("   "),{x:.7,y:5.1,w:12,h:.8,fontSize:15,color:"DDF2F2",fontFace:FONT,valign:"top"});
  s.addText(datum,{x:.7,y:6.3,w:12,h:.4,fontSize:14,color:"DDF2F2",fontFace:FONT})}
 // 2. alle vakken in één oogopslag
 {const Z=z0,s=slide("In één oogopslag: alle vakken",`${m}meting ${j} · schoolgemiddelde groep 3 t/m 7; referentieniveaus: groep 8 (B8)`);
  const hd=["Vak","Leerlingen","Gem. VS","Norm VS","Vorig jaar",...(Z?[`Niv. ${lR(Z)}`]:[]),"Groepen op norm","2F / 1S groep 8"].map(t=>cell(t,{b:1,c:"FFFFFF",f:PX.d,a:"center"}));
  const rows=VV.map(v=>{const A=agg({j,m,v}),P=vj?agg({j:vj,m,v}):null,nv=nVS(v,m),t=tVS(A.vs,nv),d=dif(A.vs,P?.vs);
   const tl=LG.map(g=>tVS(agg({j,m,v,g}).vs,nVS(v,m,g))).filter(Boolean),okn=tl.filter(x=>x=="ok").length,tg=tl.length?okn==tl.length?"ok":okn<tl.length/2?"no":"":"";
   const r8=v!==DMT?agg({j,m:"Midden",v,g:8}).ref:null,d8=v!==DMT?S.i.sig[v][8][1]||null:null,t8=r8&&r8.n?tP(r8.p2,d8):"";
   const x1=Z?xN(Z,A):null,n1=Z?nN(Z,v,0):null,tz=Z?tN(x1,Z,n1):"";
   return[cell(v,{a:"left",b:1}),cell(A.n||"–"),cell(f1(A.vs)+mk(t),{...tc(t),b:1}),cell(nv?f1(nv).replace(",0",""):"–"),cell(sg(d),{c:tD(d)=="up"?PX.ok:tD(d)=="dn"?PX.no:PX.ink}),...(Z?[cell(pc(x1)+mk(tz),tc(tz))]:[]),cell(tl.length?`${okn} van ${tl.length}`+mk(tg):"–",tc(tg)),cell(r8&&r8.n?pc(r8.p2)+mk(t8):"–",tc(t8))]});
  const cw=[3,1.2,1.5,1.1,1.2,...(Z?[1.3]:[]),1.6,1.6],k=12.3/cw.reduce((a,b)=>a+b,0);
  s.addTable([hd,...rows],{x:.5,y:1.6,w:12.3,colW:cw.map(x=>x*k),rowH:.6,border:{type:"solid",color:PX.line,pt:.75},fontFace:FONT});
  s.addText(`Gem. VS: gewogen gemiddelde vaardigheidsscore van groep 3 t/m 7, met de norm van de school. Vorig jaar = verschil met ${vj||"het vorige schooljaar"}. Groepen op norm: groep 3 t/m 7. ✓ norm of doel gehaald, ✗ niet gehaald.`,{x:.5,y:5.7,w:12.3,h:.8,fontSize:12,color:PX.mut,fontFace:FONT,valign:"top"});
  s.addNotes("Begin met het totaalbeeld over alle vakken: waar staan we goed, waar is aandacht nodig? Daarna per vak de trend en de groepen.")}
 // 3. per vak een hoofdstuk: scheidingsdia, trend van de school, dan de groepen van dit schooljaar vergelijken
 for(const[vi,v]of VV.entries()){
 const A=agg({j,m,v}),P=vj?agg({j:vj,m,v}):null,nv=nVS(v,m),Gs=GR.map(g=>({g,a:agg({j,m:gm(g),v,g}),p:vj?agg({j:vj,m:gm(g),v,g}):null,nv:nVS(v,gm(g),g)}));
 const DG=o.dwars?pptDwarsGr(j,v,m):[],g3r=GR.filter(g=>g>=REFV),hasRef=v!==DMT&&g3r.some(g=>agg({j,m:gm(g),v,g}).ref.n);
 sepS(`Deel ${vi+1} van ${NV}`,v,"Eerst de trend van de school, daarna de groepen van dit schooljaar naast elkaar.",`${v}, ${mt} ${j} · ${datum}`);
 if(o.school){
 // 3. schoolgemiddelde door de jaren
 {const J=W.map(y=>({y,a:agg({j:y,m,v})})),s=slide("Schoolgemiddelde door de jaren",`${v}, ${mt}, gewogen gemiddelde vaardigheidsscore`);
  const data=[{type:pp.ChartType.line,data:[{name:"Schoolgemiddelde",labels:W,values:J.map(x=>r1(x.a.vs))}],options:{chartColors:[PX.d],lineSize:4,lineDataSymbol:"circle",lineDataSymbolSize:10,showValue:true,dataLabelFormatCode:"0.0",dataLabelPosition:"t",dataLabelFontSize:13,dataLabelColor:PX.ink}}];
  if(nv)data.push({type:pp.ChartType.line,data:[{name:"Norm "+f1(nv).replace(",0",""),labels:W,values:W.map(()=>nv)}],options:{chartColors:[PX.o],lineSize:2,lineDash:"dash",lineDataSymbol:"none"}});
  const vals=J.map(x=>x.a.vs).filter(isN).concat(nv?[nv]:[]);
  s.addChart(data,{x:.5,y:1.5,w:12.3,h:5.3,...ax,showLegend:true,legendPos:"b",valAxisMinVal:vals.length?Math.floor(Math.min(...vals)/5)*5-5:0,valAxisMaxVal:vals.length?Math.ceil(Math.max(...vals)/5)*5+5:100,valAxisLabelFormatCode:"0"});
  s.addNotes("Elk jaar zitten er andere leerlingen in de groepen. Kijk naar de lijn: is er een trend, of schommelt het?")}
 // 4. niveauverdeling door de jaren
 {const s=slide("Verdeling over de niveaus door de jaren",`${v}, ${mt}, alle leerlingen groep 3 t/m 7`),J=W.map(y=>agg({j:y,m,v}));
  s.addChart(pp.ChartType.bar,NLG.map((n,i)=>({name:n,labels:W,values:J.map(a=>p0(a.niv[i]))})),{x:.5,y:1.5,w:12.3,h:5.3,...ax,barDir:"bar",barGrouping:"percentStacked",chartColors:NIVC,showLegend:true,legendPos:"b",showValue:true,dataLabelFormatCode:'0"%"',dataLabelFontSize:11,dataLabelColor:"FFFFFF",valAxisHidden:true,catAxisOrientation:"maxMin",barGapWidthPct:40});
  s.addNotes(z0?`Norm: ${MN(z0)} ${pc(nN(z0,v,0))} van de leerlingen op niveau ${lR(z0)}.`:"Niveau I is het hoogst, niveau V het laagst.")}
 }
 if(o.groepen||DG.length||(o.ref&&hasRef))sepS(`${v} · ${mt} ${j}`,`Groepen vergelijken – schooljaar ${j}`,"De groepen van dit schooljaar naast elkaar: elke groep tegen de eigen norm.",datum);
 if(o.groepen){
 // 5. groepen naast elkaar
 {const s=slide("De groepen naast elkaar",`${v}, ${mt} ${j} · gemiddelde vaardigheidsscore per groep`),lab=Gs.map(x=>x.g==8?"Gr 8 (B8)":"Gr "+x.g);
  s.addChart([{type:pp.ChartType.bar,data:[{name:"Gem. vaardigheidsscore",labels:lab,values:Gs.map(x=>r1(x.a.vs))}],options:{chartColors:[PX.t],barGapWidthPct:60,showValue:true,dataLabelFormatCode:"0.0",dataLabelFontSize:13,dataLabelColor:PX.ink,dataLabelPosition:"outEnd"}},
   {type:pp.ChartType.line,data:[{name:"Norm per groep",labels:lab,values:Gs.map(x=>x.nv||null)}],options:{chartColors:[PX.o],lineSize:0,lineDataSymbol:"dash",lineDataSymbolSize:24}}],
   {x:.5,y:1.5,w:12.3,h:5.3,...ax,showLegend:true,legendPos:"b",valAxisMinVal:0,valAxisLabelFormatCode:"0"});
  s.addNotes("De score loopt op met de leerjaren, dus vergelijk elke groep met zijn eigen norm (oranje streepje), niet met de andere groepen. Groep 8: begintoets (B8).")}
 // 6. tabel groepen
 {const s=slide("Groepen in cijfers",`${v}, ${mt} ${j}`),Z=S.i.nn;
  const head=["Groep","Leerlingen","Gem. VS","Norm VS","T.o.v. norm",...Z.map(z=>`Niv. ${lR(z)}`),"Vorig jaar","Verschil"].map(t=>cell(t,{b:1,c:"FFFFFF",f:PX.d,a:"center"}));
  const row=(lb,a,p,nvx,v8,tot)=>{const t=tVS(a.vs,nvx),d=dif(a.vs,p?.vs);return[cell(lb,{a:"left",b:tot}),cell(a.n||"–",{b:tot}),cell(f1(a.vs)+mk(t),{...tc(t),b:1}),cell(nvx?f1(nvx).replace(",0",""):"–"),cell(nvx&&isN(a.vs)?sg(a.vs-nvx):"–",{c:t=="no"?PX.no:t=="ok"?PX.ok:PX.ink}),...Z.map(z=>{const x=xN(z,a),n=nN(z,v,v8),tt=tN(x,z,n);return cell(pc(x)+mk(tt),tc(tt))}),cell(f1(p?.vs)),cell(sg(d),{c:tD(d)=="up"?PX.ok:tD(d)=="dn"?PX.no:PX.ink})]};
  const rows=[head,...Gs.map(x=>row(gl(x.g),x.a,x.p,x.nv,x.g)),row("School (gr 3-7)",A,P,nv,0,1)];
  s.addTable(rows,{x:.5,y:1.5,w:12.3,colW:[2.2,1.3,1.5,1.2,1.3,...Z.map(()=>(12.3-2.2-1.3-1.5-1.2-1.3-1.4-1.3)/Math.max(Z.length,1)),1.4,1.3].slice(0,head.length),rowH:.42,border:{type:"solid",color:PX.line,pt:.75},fontFace:FONT});
  s.addText("Vorig jaar = dezelfde jaargroep met andere leerlingen. Groep 8 (B8) telt niet mee in de schoolrij.",{x:.5,y:6.5,w:12.3,h:.35,fontSize:11,color:PX.mut,fontFace:FONT})}
 // 7. niveauverdeling per groep
 {const s=slide("Niveauverdeling per groep",`${v}, ${mt} ${j}`),lab=Gs.map(x=>gl(x.g));
  s.addChart(pp.ChartType.bar,NLG.map((n,i)=>({name:n,labels:lab,values:Gs.map(x=>p0(x.a.niv[i]))})),{x:.5,y:1.5,w:12.3,h:5.3,...ax,barDir:"bar",barGrouping:"percentStacked",chartColors:NIVC,showLegend:true,legendPos:"b",showValue:true,dataLabelFormatCode:'0"%"',dataLabelFontSize:11,dataLabelColor:"FFFFFF",valAxisHidden:true,catAxisOrientation:"maxMin",barGapWidthPct:40});
  s.addNotes("Welke groepen hebben veel leerlingen op niveau IV en V? Wat betekent dat voor de instructie en de groepering?")}
 // 8. groei midden naar eind
 if(m=="Eind"){const R=LG.map(g=>({g,md:agg({j,m:"Midden",v,g}).vs,ed:agg({j,m:"Eind",v,g}).vs}));if(R.some(x=>isN(x.md)&&isN(x.ed))){
  const s=slide("Groei van midden naar eind",`${v}, ${j} · dezelfde leerlingen, groep 3 t/m 7`),lab=R.map(x=>"Gr "+x.g);
  s.addChart(pp.ChartType.bar,[{name:"Midden",labels:lab,values:R.map(x=>r1(x.md))},{name:"Eind",labels:lab,values:R.map(x=>r1(x.ed))}],{x:.5,y:1.5,w:8.2,h:5.3,...ax,barGrouping:"clustered",chartColors:[PX.o,PX.d],showLegend:true,legendPos:"b",showValue:true,dataLabelFormatCode:"0",dataLabelFontSize:11,valAxisMinVal:0,barGapWidthPct:50});
  const gr=R.map(x=>({g:x.g,d:dif(x.ed,x.md),nd:dif(nVS(v,"Eind",x.g),nVS(v,"Midden",x.g))}));
  s.addTable([[cell("Groep",{b:1,c:"FFFFFF",f:PX.d,a:"left"}),cell("Groei",{b:1,c:"FFFFFF",f:PX.d}),cell("Verwacht",{b:1,c:"FFFFFF",f:PX.d})],...gr.map(x=>{const t=isN(x.d)&&isN(x.nd)?(x.d>=x.nd-1e-9?"ok":"no"):"";return[cell("Groep "+x.g,{a:"left"}),cell(sg(x.d)+mk(t),tc(t)),cell(isN(x.nd)?sg(x.nd):"–")]})],{x:9,y:1.7,w:3.8,colW:[1.4,1.3,1.1],rowH:.45,border:{type:"solid",color:PX.line,pt:.75}});
  s.addText("Verwacht = verschil tussen de eind- en middennorm van de groep.",{x:9,y:5,w:3.8,h:.8,fontSize:11,color:PX.mut,fontFace:FONT});
  s.addNotes("Hier zie je wat het onderwijs in de tweede helft van het jaar heeft opgeleverd, bij dezelfde leerlingen.")}}
 }
 // dwarsdoorsnede: per leerjaar met parallelgroepen de groepen naast elkaar, door de jaren (max. 5)
 if(DG.length){for(const g of DG){const mm=gm(g),Y=W.filter(y=>npar(y,g)>1&&subsOf(y,mm,v,g).some(r=>!leegR(r)));if(!Y.length)continue;
  const L=[...new Set(Y.flatMap(y=>subsOf(y,mm,v,g).filter(r=>!leegR(r)).map(r=>r[14])))].sort(),cel=(y,l)=>{const r=subsOf(y,mm,v,g).find(r=>r[14]==l&&!leegR(r));return r?aggR([r]):null};
  const nvg=nVS(v,mm,g),lastJ=Y.at(-1),wat=g==8?"begintoets (B8)":mt,s=slide(`Dwarsdoorsnede groep ${g}`,`${v}, ${wat} · ${Y.length>1?Y[0]+" t/m "+lastJ:lastJ} · elke groep heeft andere leerlingen`);
  const kl=PKL.map(c=>c.slice(1));
  if(Y.length==1){s.addChart([{type:pp.ChartType.bar,data:[{name:"Gem. vaardigheidsscore",labels:L.map(l=>pname(g,l)),values:L.map(l=>r1(cel(lastJ,l)?.vs))}],options:{chartColors:[PX.t],barGapWidthPct:60,showValue:true,dataLabelFormatCode:"0.0",dataLabelFontSize:13,dataLabelColor:PX.ink,dataLabelPosition:"outEnd"}},
    ...(nvg?[{type:pp.ChartType.line,data:[{name:"Norm "+f1(nvg).replace(",0",""),labels:L.map(l=>pname(g,l)),values:L.map(()=>nvg)}],options:{chartColors:[PX.o],lineSize:2,lineDash:"dash",lineDataSymbol:"none"}}]:[])],{x:.5,y:1.5,w:7.6,h:5.3,...ax,showLegend:true,legendPos:"b",valAxisMinVal:0,valAxisLabelFormatCode:"0"})}
  else{const data=L.map((l,i)=>({type:pp.ChartType.line,data:[{name:pname(g,l),labels:Y,values:Y.map(y=>r1(cel(y,l)?.vs))}],options:{chartColors:[kl[i%kl.length]],lineSize:3,lineDataSymbol:"circle",lineDataSymbolSize:9,showValue:true,dataLabelFormatCode:"0.0",dataLabelPosition:"t",dataLabelFontSize:11}}));
   if(nvg)data.push({type:pp.ChartType.line,data:[{name:"Norm "+f1(nvg).replace(",0",""),labels:Y,values:Y.map(()=>nvg)}],options:{chartColors:[PX.mut],lineSize:2,lineDash:"dash",lineDataSymbol:"none"}});
   const vals=Y.flatMap(y=>L.map(l=>cel(y,l)?.vs)).filter(isN).concat(nvg?[nvg]:[]);
   s.addChart(data,{x:.5,y:1.5,w:7.6,h:5.3,...ax,showLegend:true,legendPos:"b",valAxisMinVal:Math.floor(Math.min(...vals)/5)*5-5,valAxisMaxVal:Math.ceil(Math.max(...vals)/5)*5+5,valAxisLabelFormatCode:"0"})}
  const hd=["Groep","Lln","Gem. VS",...(z0?[`Niv. ${lR(z0)}`]:[])].map(t=>cell(t,{b:1,c:"FFFFFF",f:PX.d,a:"center"}));
  s.addTable([hd,...L.map(l=>{const a=cel(lastJ,l);if(!a)return[cell(pname(g,l),{a:"left"}),cell("–"),cell("–"),...(z0?[cell("–")]:[])];const t=tVS(a.vs,nvg);return[cell(pname(g,l),{a:"left"}),cell(a.n||"–"),cell(f1(a.vs)+mk(t),tc(t)),...(z0?[cell(pc(xN(z0,a)))]:[])]})],{x:8.4,y:1.7,w:4.4,colW:z0?[1.6,.7,1.1,1]:[2.1,.9,1.4],rowH:.45,border:{type:"solid",color:PX.line,pt:.75}});
  s.addText(`Cijfers van ${lastJ}${nvg?", norm "+f1(nvg).replace(",0",""):""}. Kijk ook naar het aantal leerlingen en de verdeling over de niveaus.`,{x:8.4,y:5.6,w:4.4,h:1,fontSize:11,color:PX.mut,fontFace:FONT,valign:"top"});
  s.addNotes("Verschillen tussen parallelgroepen: ligt het aan de aanpak, de groepssamenstelling of de leerkracht? Wat kunnen de groepen van elkaar leren?")}}
 // 9. referentieniveaus
 if(o.ref&&hasRef){const g3=GR.filter(g=>g>=REFV),R=g3.map(g=>({g,r:agg({j,m:gm(g),v,g}).ref})),hoog=v===VAK[1]?"1S":"2F",D1=g=>S.i.sig[v][g][0]||null,D2=g=>S.i.sig[v][g][1]||null;
  if(R.some(x=>x.r.n)){const s=slide("Referentieniveaus groep 6, 7 en 8",`${v}, ${mt} ${j} · groep 8: begintoets (B8)`),lab=R.map(x=>gl(x.g));
   s.addChart(pp.ChartType.bar,[{name:hoog,labels:lab,values:R.map(x=>p0(x.r.p2))},{name:"1F",labels:lab,values:R.map(x=>x.r.n?p0(x.r.b/x.r.n):null)},{name:"Nog niet 1F",labels:lab,values:R.map(x=>p0(x.r.pa))}],{x:.5,y:1.5,w:7.4,h:4.6,...ax,barDir:"bar",barGrouping:"percentStacked",chartColors:[PX.d,PX.l,PX.o],showLegend:true,legendPos:"b",showValue:true,dataLabelFormatCode:'0"%"',dataLabelFontSize:12,valAxisHidden:true,catAxisOrientation:"maxMin",barGapWidthPct:40});
   const H=cell;s.addTable([[H("Groep",{b:1,c:"FFFFFF",f:PX.d,a:"left"}),H("1F of hoger",{b:1,c:"FFFFFF",f:PX.d}),H("Doel",{b:1,c:"FFFFFF",f:PX.d}),H(hoog,{b:1,c:"FFFFFF",f:PX.d}),H("Doel",{b:1,c:"FFFFFF",f:PX.d})],...R.map(({g,r})=>{const t1=tP(r.p1,D1(g)),t2=tP(r.p2,D2(g));return[H(gl(g),{a:"left"}),H(pc(r.p1)+mk(t1),tc(t1)),H(pc(D1(g))),H(pc(r.p2)+mk(t2),tc(t2)),H(pc(D2(g)))]})],{x:8.2,y:1.7,w:4.6,colW:[1.4,1,.7,.8,.7],rowH:.45,border:{type:"solid",color:PX.line,pt:.75}});
   s.addText("Doel: het eigen doel van de school per groep. Landelijke ambitie eind groep 8: 85% 1F en 65% 1S/2F. Groep 8: begintoets (B8).",{x:8.2,y:4,w:4.6,h:1.4,fontSize:11,color:PX.mut,fontFace:FONT});
   const Wr=W,Hr=Wr.map(y=>g3.map(g=>agg({j:y,m:gm(g),v,g}).ref));
   s.addNotes(`Door de jaren (${hoog}): `+g3.map((g,i)=>`groep ${g}: ${Hr.map(r=>pc(r[i].p2)).join(", ")}`).join("; ")+".")}}
 // 10. per groep door de jaren (hoort bij het hoofdstuk groepen)
 if(o.groepen)for(const g of GR){const mm=gm(g),L=W.map(y=>({y,a:agg({j:y,m:mm,v,g})}));if(!L.some(x=>isN(x.a.vs)))continue;const nvg=nVS(v,mm,g),cur=L.at(-1).a,t=tVS(cur.vs,nvg),okj=L.filter(x=>tVS(x.a.vs,nvg)=="ok").length,tt=L.filter(x=>tVS(x.a.vs,nvg)).length;
  const s=slide(`${gl(g)} door de jaren`,`${v}, ${g==8?"begintoets (B8)":mt} · elk jaar andere leerlingen`);
  const data=[{type:pp.ChartType.line,data:[{name:gl(g),labels:W,values:L.map(x=>r1(x.a.vs))}],options:{chartColors:[g==8||m=="Midden"?PX.o:PX.d],lineSize:4,lineDataSymbol:"circle",lineDataSymbolSize:10,showValue:true,dataLabelFormatCode:"0.0",dataLabelPosition:"t",dataLabelFontSize:13}}];
  if(nvg)data.push({type:pp.ChartType.line,data:[{name:"Norm "+nvg,labels:W,values:W.map(()=>nvg)}],options:{chartColors:[PX.mut],lineSize:2,lineDash:"dash",lineDataSymbol:"none"}});
  const vals=L.map(x=>x.a.vs).filter(isN).concat(nvg?[nvg]:[]);
  s.addChart(data,{x:.5,y:1.5,w:8.6,h:5.3,...ax,showLegend:true,legendPos:"b",valAxisMinVal:Math.floor(Math.min(...vals)/5)*5-5,valAxisMaxVal:Math.ceil(Math.max(...vals)/5)*5+5,valAxisLabelFormatCode:"0"});
  tile(s,9.4,1.6,3.4,`${gl(g)}, ${j}`,f1(cur.vs),nvg?`norm ${nvg}`:"geen norm",t);
  tile(s,9.4,3.7,3.4,"Norm gehaald",tt?`${okj} van ${tt}`:"–","schooljaren","");
  s.addText(z0?`Niveau ${lR(z0)}: ${pc(xN(z0,cur))}`:"",{x:9.4,y:5.8,w:3.4,h:.5,fontSize:14,color:PX.ink,fontFace:FONT})}
 }
 // 11. bespreekvragen
 if(o.vragen){sepV();let n=0;
  for(const r of sbQuestions()){const s=slide(r.h,r.hv),fs=r.q.length>4?18:20,T=[];
   r.q.forEach((x,i)=>{const last=i==r.q.length-1;n++;T.push({text:`${n}. ${x.q}`,options:{breakLine:!!x.h||!last,paraSpaceAfter:x.h?2:12}});
    if(x.h)T.push({text:x.h,options:{fontSize:fs-5,color:PX.mut,breakLine:!last,paraSpaceAfter:12}})});
   s.addText(T,{x:.7,y:1.6,w:11.8,h:5,fontSize:fs,color:PX.ink,fontFace:FONT,valign:"top"})}}
 return pp};
const PPT_DEF={school:true,groepen:true,dwars:true,ref:true,vragen:true};
// vakken in de PowerPoint: P.vakken (in de volgorde van VAK); oude instellingen met één vak (P.vak) geven alle vakken,
// want de PowerPoint is nu een schoolbespreking over alle vakken
function pptVakken(P){const L=Array.isArray(P&&P.vakken)?VAK.filter(v=>P.vakken.includes(v)):[];return L.length?L:[...VAK]}
// P = {vakken, met, jaar, o:{school,groepen,dwars,ref,vragen}}; zonder P: alle vakken en de huidige meting en het huidige schooljaar
async function exportPptx(btn,P){const old=btn.textContent;btn.disabled=true;btn.textContent="PowerPoint wordt gemaakt…";
 P={met:S.k.met,jaar:S.k.jaar,o:{...PPT_DEF},...(P||{})};P.vakken=pptVakken(P);delete P.vak;
 try{const pp=await makePptx(P),data=await pp.write({outputType:"blob"});logEv("teambespreking-pptx",{s:P,sum:pptSom(P)});const filename=`Groepskompas_schoolbespreking_${P.jaar}_${gem(P.met)}meting.pptx`.replace(/[()]/g,"").replace(/ /g,"_");
  if(!dlReady){const a=document.createElement("a");a.href=URL.createObjectURL(data);a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5e3)}
  else{if(dl===undefined)await dlReady;if(!dl)throw new Error("Opslaan kan niet in deze weergave.");await dl.save({filename,data})}}
 catch(e){alert("De PowerPoint is niet gemaakt: "+e.message)}finally{btn.disabled=false;btn.textContent=old}}
window.__t.makePptx=makePptx;

// ---------- Groepsanalyse: per groep de cijfers + bespreekvragen + agendapunten (PDF) ----------
// Pagina 1: groep door de jaren (zelfde tabel en grafiek als in de app). Pagina 2: kerncijfers, open vragen met schrijfruimte voor het team, en een afsprakentabel.
function gaFacts(g){const v=S.k.vak,Y=SJ(),iY=JAREN.indexOf(Y),Yp=JAREN[iY-1],z0=S.i.nn[0],b8=g==8;
 const mid=agg({j:Y,m:"Midden",v,g}),eind=b8?null:agg({j:Y,m:"Eind",v,g}),cur=b8?mid:isN(eind.vs)?eind:mid,cm=b8?"Midden":isN(eind.vs)?"Eind":"Midden";
 const nM=nVS(v,"Midden",g),nE=nVS(v,"Eind",g),nc=nVS(v,cm,g),prev=Yp?agg({j:Yp,m:cm,v,g}):null;
 const coh=g>3&&Yp?agg({j:Yp,m:"Eind",v,g:g-1}):null;
 return{v,Y,g,b8,mid,eind,cur,cm,nM,nE,nc,prev,coh,z0,n:cur.n||0,
  ivv:cur.n?cur.niv[3]+cur.niv[4]:null,i1:cur.n?cur.niv[0]:null,gr:b8?null:dif(eind.vs,mid.vs),ex:b8?null:dif(nE,nM),
  ref:g>=REFV&&v!==DMT?{r:cur.ref,D1:S.i.sig[v][g][0]||null,D2:S.i.sig[v][g][1]||null,hoog:v===VAK[1]?"1S":"2F"}:null}}
const ll=(p,n)=>isN(p)&&n?Math.round(p*n):null;
function gaText(F){const{g,v,cur,cm,nc,b8}=F,lab=b8?"groep 8 (B8)":"groep "+g,meet=b8?"begintoets (B8)":gem(cm)+"meting";
 // kerncijfers: alleen feiten en een korte duiding van de getallen, geen conclusies; die trekt het team
 const K=[];
 {const xt=xTekst(F.Y,cm,v,[g]);if(xt)K.push(["Leerlingen",xt+" (de cijfers gaan over de meegetelde leerlingen)"])}
 K.push(["Vaardigheidsscore",`${f1(cur.vs)}${nc?` · norm ${f1(nc).replace(",0","")} (${sg(cur.vs-nc)})`:""}`]);
 if(isN(F.gr))K.push(["Groei midden-eind",`${sg(F.gr)}${isN(F.ex)?` · verwacht ${sg(F.ex)}`:""}`]);
 if(isN(F.ivv))K.push(["Niveau IV en V",`${pc(F.ivv)}${ll(F.ivv,F.n)?` · ongeveer ${ll(F.ivv,F.n)} leerlingen`:""}`]);
 if(isN(F.i1))K.push(["Niveau I",`${pc(F.i1)}${ll(F.i1,F.n)?` · ongeveer ${ll(F.i1,F.n)} leerlingen`:""}`]);
 if(F.coh&&isN(F.coh.vs)&&isN(F.mid.vs))K.push(["Zelfde leerlingen",`eind gr ${g-1}: ${f1(F.coh.vs)}, nu ${b8?"B8":"midden"}: ${f1(F.mid.vs)} (${sg(F.mid.vs-F.coh.vs)})`]);
 if(F.prev&&isN(F.prev.vs)&&isN(cur.vs))K.push([`Groep ${g} vorig jaar`,`${f1(F.prev.vs)} (andere leerlingen, ${sg(cur.vs-F.prev.vs)})`]);
 if(F.ref&&F.ref.r.n){const{r,D1,D2,hoog}=F.ref;K.push(["Referentieniveaus",`1F+ ${pc(r.p1)}${D1?` (doel ${pc(D1)})`:""} · ${hoog} ${pc(r.p2)}${D2?` (doel ${pc(D2)})`:""}`])}
 const Q=gbQuestions(b8,cm);
 return{K,Q,lab,meet}}
function gaPages(d,groups){const g=pdfCtx(d),X=14,W=182;let first=true;
 for(const gr of groups){const F=gaFacts(gr);if(!F.cur.n&&!isN(F.cur.vs))continue;const T=gaText(F);
  // pagina 1: de cijfers
  const old={gr:S.k.gr,gb:S.k.gb};S.k.gr=gr;S.k.gb=gr<8;const m=M.groep();S.k.gr=old.gr;S.k.gb=old.gb;
  if(!first)d.addPage();first=false;
  page(g,{...m,title:`Groepsanalyse ${T.lab}`,sub:`${F.v} · ${gr==8?"begintoets (B8)":"midden- en eindmeting"} · t/m ${F.Y}`},1,1);
  // pagina 2: het team bespreekt en schrijft de antwoorden op
  d.addPage();let y=sheet(g,{title:`Groepsbespreking ${T.lab}`,sub:`${F.v} · ${T.meet} ${F.Y}`,lead:"",kpi:[],parts:[]},2,2,0)-9;
  g.text("Datum: ..........................................   Aanwezig: ..........................................................................................",X,y,2.9,g.mut);y+=5;
  // kerncijfers in twee kolommen
  const half=W/2,rows=Math.ceil(T.K.length/2),kh=rows*5.4+4;g.rect(X,y,W,kh,C.s,1.5);
  T.K.forEach((k,i)=>{const cx=X+3+(i%2)*half,cy=y+5.6+Math.floor(i/2)*5.4;g.text(k[0],cx,cy,2.7,g.mut,1);g.text(k[1],cx+31,cy,fit(g,k[1],half-37,2.9),g.ink)});
  y+=kh+5;
  // rubrieken met vragen; loopt door op een volgende pagina als het niet past (een rubriekkop blijft bij zijn eerste vraag)
  const nul=()=>{},dry={rect:nul,path:nul,text:nul,w:(...a)=>g.w(...a)},BOT=283;let nr=0;
  const vraag=(c,x,n,y)=>{const qt=`${n}. ${x.q}`;let qs=3.6;while(qs>3&&wrap(c,qt,W,qs,1).length>2)qs-=.2;const ql=wrap(c,qt,W,qs,1);
   ql.forEach((l,k)=>{c.text(l,X,y,qs,C.d,1);if(k<ql.length-1)y+=4.4});
   if(x.h){const lw=c.w(ql[ql.length-1],qs,1);if(lw+3+c.w(x.h,2.8)<=W)c.text(x.h,X+lw+3,y,2.8,g.mut);else for(const l of wrap(c,x.h,W,2.8)){y+=3.8;c.text(l,X,y,2.8,g.mut)}}y+=2.2;
   if(x.tab){y+=1.6;let cx=X;x.th.forEach((h,k)=>{const w=x.w[k];c.rect(cx,y,w-.6,5.6,C.t,.6);c.text(h,cx+2,y+3.9,fit(c,h,w-4,2.9,1),"#ffffff",1);cx+=w});y+=6.2;
    for(let r=0;r<x.rows;r++){cx=X;x.w.forEach(w=>{c.path([[cx,y],[cx+w-.6,y],[cx+w-.6,y+5.8],[cx,y+5.8],[cx,y]],"#cfdede",.25);cx+=w});y+=6.3}return y+4.2}
   for(let r=0;r<3;r++){y+=5.5;c.path([[X,y],[X+W,y]],"#cfdede",.2)}return y+4.2};
  const kop=(c,t,y,hv)=>{const u=t.toUpperCase(),z=fit(c,u,W-12,2.9,1),x1=X+3.4+c.w(u,z,1)+3;c.rect(X,y,1.3,4.4,C.o);c.text(u,X+3.4,y+3.4,z,C.d,1);let x2=x1;if(hv){const hz=fit(c,hv,X+W-x1-4,2.8);c.text(hv,x1,y+3.4,hz,g.mut);x2=x1+c.w(hv,hz)+3}if(x2<X+W-4)c.path([[x2,y+2.2],[X+W,y+2.2]],"#cfdede",.2);return y+9.4};
  const verder=()=>{d.addPage();return sheet(g,{title:`Groepsbespreking ${T.lab} (vervolg)`,sub:`${F.v} · ${T.meet} ${F.Y}`,lead:"",kpi:[],parts:[]},2,2,0)-9};
  // past alles net niet op deze pagina, dan eerst tabellen inkorten (tot 3 rijen, de laatste tabel eerst) voordat er een pagina bij komt
  const hoog=()=>{let h=0,n=0;T.Q.r.forEach((rh,k)=>T.Q.q.filter(x=>x.rub==k).forEach((x,j)=>{h+=vraag(dry,x,++n,0)+(j==0?kop(dry,rh,0,T.Q.rh&&T.Q.rh[k]):0)}));return h-4.2};
  for(let t=0;t<12&&y+hoog()>BOT;t++){const x=[...T.Q.q].reverse().find(x=>x.tab&&x.rows>3);if(!x)break;x.rows--}
  if(y+hoog()>BOT)T.Q=gbQuestions(F.b8,F.cm); // past toch niet: volle tabellen en doorlopen op een volgende pagina
  T.Q.r.forEach((rh,k)=>{const R=T.Q.q.filter(x=>x.rub==k);if(!R.length)return;
   R.forEach((x,j)=>{nr++;let h=vraag(dry,x,nr,0);if(j==0)h+=kop(dry,rh,0,T.Q.rh&&T.Q.rh[k]);if(y+h-4.2>BOT)y=verder();if(j==0)y=kop(g,rh,y,T.Q.rh&&T.Q.rh[k]);y=vraag(g,x,nr,y)})})}
 // paginanummers over het geheel
 const n=d.getNumberOfPages();for(let i=1;i<=n;i++){d.setPage(i);g.rect(X+120,285.5,W-120,4.5,"#ffffff");g.text(`Pagina ${i} van ${n}`,X+W,288.5,2.6,g.mut,0,"end")}}
// P = {vak, jaar, which, gr} bij 'Opnieuw downloaden'; zonder P de huidige keuze. Grafieken door de jaren: max. 5 schooljaren (printJaren).
async function exportGa(btn,which,P){const old=btn.textContent;btn.disabled=true;btn.textContent="PDF wordt gemaakt…";const k0={vak:S.k.vak,jaar:S.k.jaar,gr:S.k.gr};
 try{if(!window.jspdf)throw new Error("De PDF-module is niet geladen.");
  if(P){if(VAK.includes(P.vak))S.k.vak=P.vak;if(JAREN.includes(P.jaar))S.k.jaar=P.jaar;if(GR.includes(+P.gr))S.k.gr=+P.gr}
  const d=new window.jspdf.jsPDF({unit:"mm",format:"a4"}),groups=which=="all"?GR:[S.k.gr];
  d.setProperties({title:"Groepsanalyse Groepskompas"});printSync(()=>gaPages(d,groups));
  const s={vak:S.k.vak,jaar:SJ(),which,gr:S.k.gr},filename=`Groepskompas_groepsanalyse_${which=="all"?"alle_groepen":"groep_"+S.k.gr}_${S.k.vak}_${SJ()}.pdf`.replace(/[()]/g,"").replace(/ /g,"_");
  Object.assign(S.k,k0);logEv("groepsanalyse-pdf",{s,sum:`${which=="all"?"Alle groepen":s.gr==8?"Groep 8 (B8)":"Groep "+s.gr}, ${s.vak}`+(jarenSom(s.jaar)||" · "+s.jaar)});
  const data=d.output("blob");
  if(!dlReady){const a=document.createElement("a");a.href=URL.createObjectURL(data);a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5e3)}
  else{if(dl===undefined)await dlReady;if(!dl)throw new Error("Opslaan kan niet in deze weergave.");await dl.save({filename,data})}}
 catch(e){alert("De groepsanalyse is niet gemaakt: "+e.message)}finally{Object.assign(S.k,k0);btn.disabled=false;btn.textContent=old}}
$("m").addEventListener("click",e=>{const b=e.target.closest("button[data-ga]");if(b)exportGa(b,b.dataset.ga)});
window.__t.gaPages=gaPages;window.__t.gaText=g=>gaText(gaFacts(g));

// ---------- huisstijl: eigen kleuren per school ----------
const STD={d:"#007c80",o:"#f28c28"},PAL0={d:"#007c80",t:"#00a6a6",l:"#9ed9d9",lo:"#f9b872",o:"#f28c28",s:C.s};
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),tohex=a=>"#"+a.map(x=>Math.round(Math.max(0,Math.min(255,x))).toString(16).padStart(2,"0")).join("");
const mixw=(h,f)=>tohex(hx(h).map(x=>x+(255-x)*f));
const lum=h=>{const[r,g,b]=hx(h).map(x=>{x/=255;return x<=.03928?x/12.92:((x+.055)/1.055)**2.4});return .2126*r+.7152*g+.0722*b},contrast=h=>1.05/(lum(h)+.05);
function palette(k){if(!k||(k.d.toLowerCase()==STD.d&&k.o.toLowerCase()==STD.o))return{...PAL0};return{d:k.d,t:mixw(k.d,.28),l:mixw(k.d,.62),o:k.o,lo:mixw(k.o,.42),s:mixw(k.d,.9)}}
function applyTheme(){const P=palette(S.i.kleur);Object.assign(C,P);NC.splice(0,NC.length,C.d,C.t,C.l,C.lo,C.o);
 const R=document.documentElement.style,own=!!S.i.kleur;R.setProperty("--teal",C.d);R.setProperty("--or",C.o);
 if(own){R.setProperty("--soft",`light-dark(${C.s},#143638)`);R.setProperty("--link",`light-dark(${C.d},#6fd6d3)`)}else{R.removeProperty("--soft");R.removeProperty("--link")}}
function huisstijl(){const k=S.i.kleur||STD,P=palette(S.i.kleur),c=contrast(k.d);
 return`<section id="hs"><h2>Huisstijl</h2><p>Gebruik de kleuren van je school in de app, de PDF-rapporten en de PowerPoint. Het logo van Groepskompas blijft zoals het is.</p>
<div class="hs"><label>Hoofdkleur<input type="color" id="k-d" value="${k.d}"></label><label>Accentkleur<input type="color" id="k-o" value="${k.o}"></label>
<div class="sw" aria-label="Voorbeeld van de kleuren">${[P.d,P.t,P.l,P.lo,P.o].map(x=>`<span style="background:${x}"></span>`).join("")}</div>
${S.i.kleur?`<button class="btn" id="k-std">Standaardkleuren terugzetten</button>`:`<span class="note">Nu: de standaardkleuren van Groepskompas.</span>`}</div>
<p class="note"${c<4.5?' style="color:var(--no);font-weight:600"':""}>${c<4.5?"Let op: de hoofdkleur is erg licht, waardoor witte tekst in de kopbalk slecht leesbaar is. Kies een donkerdere hoofdkleur.":"De hoofdkleur wordt gebruikt voor de kopbalk, titels en grafieken; de accentkleur voor markeringen. Niveau I t/m V krijgen tinten van beide."}</p></section>`}
$("m").addEventListener("input",e=>{const t=e.target;if(t.id!="k-d"&&t.id!="k-o")return;S.i.kleur={d:$("k-d").value,o:$("k-o").value};applyTheme();const P=palette(S.i.kleur);document.querySelectorAll("#hs .sw span").forEach((x,i)=>x.style.background=[P.d,P.t,P.l,P.lo,P.o][i])});
$("m").addEventListener("change",e=>{const t=e.target;if(t.id!="k-d"&&t.id!="k-o")return;S.i.kleur={d:$("k-d").value,o:$("k-o").value};applyTheme();save();show()});
$("m").addEventListener("click",e=>{if(e.target.id!="k-std")return;delete S.i.kleur;applyTheme();save();show()});

const logEv=(t,x)=>{try{if(LOADED&&!GATE)api("event",{t,...(x||{})}).then(()=>{if(x)dlLoad(1)},()=>{})}catch{}};
// ---------- versies: handmatig opslaan, eerdere versies terugzetten, wie wijzigde wat ----------
const SOORT={automatisch:"Automatisch opgeslagen",opgeslagen:"Opgeslagen","voor terugzetten":"Stand vóór terugzetten",teruggezet:"Teruggezet","voor wissen":"Stand vóór wissen"};
const nuTxt=()=>{const d=new Date(),p=n=>String(n).padStart(2,"0");return`${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`};
function wieLaatst(){const{vak,met,jaar}=S.k;let b=null;for(const r of S.d)if(r[0]==jaar&&r[1]==met&&r[2]==vak){const w=WHO[rkey(r)];if(w&&(!b||w[0]>b[0]))b=w}
 return b?`<p class="note" style="margin-top:-8px">Laatst gewijzigd door <b>${esc(b[1])}</b> op ${dt(b[0])}.</p>`:""}
function versies(){if(!CAN_EDIT)return"";if(VERS===null){VERS=false;api("versions").then(d=>{VERS=d.versions;if(tab=="invoer")show()},()=>{VERS=[]})}
 const L=VERS||[];
 return`<section id="versies" style="margin-top:28px"><h2>Versies</h2><p class="note">Elke wijziging wordt meteen opgeslagen. Wijzigingen van één persoon binnen een half uur vormen samen één versie; met <b>Opslaan</b> leg je de stand vast als aparte versie. Zet je een oudere versie terug, dan wordt de huidige stand eerst zelf als versie bewaard.</p>
<div class="scroll"><table><thead><tr><th>Datum en tijd</th><th>Door</th><th>Soort</th><th>Ingevulde regels</th><th></th></tr></thead><tbody>${VERS===false?`<tr><td colspan="5">Versies laden…</td></tr>`:L.map((v,i)=>`<tr><td>${dt(v.created_at)}</td><td>${esc(v.name||"verwijderd account")}</td><td>${esc(SOORT[v.kind]||v.kind)}${v.note?` <span class="note">(${esc(v.note)})</span>`:""}</td><td>${v.nrows}</td><td>${i==0?`<span class="note">huidige stand</span>`:`<button class="btn sm" data-vr="${v.id}">Terugzetten</button>`}</td></tr>`).join("")||`<tr><td colspan="5">Nog geen versies. Zodra er resultaten worden ingevuld, verschijnen ze hier.</td></tr>`}</tbody></table></div><p class="note">De laatste 100 versies blijven bewaard.</p></section>`}
$("m").addEventListener("click",async e=>{const b=e.target.closest("button[data-vs],button[data-vr]");if(!b)return;
 try{if(b.dataset.vs){b.disabled=true;clearTimeout(syncT);await push();if(pending)throw new Error("de laatste wijzigingen zijn nog niet opgeslagen");await api("version_save",{});VERS=null;setSt("Versie opgeslagen om "+nuTxt().slice(11,16));show();return}
  if(!b.dataset.sure){b.dataset.sure=1;b.textContent="Zeker? Klik nogmaals";return}
  b.disabled=true;clearTimeout(syncT);await push();await api("version_restore",{id:+b.dataset.vr});location.reload()}
 catch(err){b.disabled=false;alert("Dat lukte niet: "+err.message)}});

// melding zolang de school nog de voorbeeldgegevens heeft
function demoBar(){if(!S.i.demo||!S.d.some(r=>isN(r[4])))return"";
 return`<div class="demo" role="status"><p><b>Dit zijn voorbeeldgegevens</b> van een fictieve school, zodat je meteen ziet wat Groepskompas doet. ${CAN_EDIT?"Klaar om te beginnen? Wis ze en voer je eigen resultaten in.":"De directie of intern begeleider kan ze wissen en de eigen resultaten invoeren."}</p>${CAN_EDIT?`<button class="btn" data-demo="1">Voorbeeldgegevens wissen</button>`:""}</div>`}
$("m").addEventListener("click",e=>{const b=e.target.closest("button[data-demo]");if(!b)return;
 if(!b.dataset.sure){b.dataset.sure=1;b.textContent="Zeker weten? Klik nogmaals";return}
 b.disabled=true;clearTimeout(syncT);push().then(()=>api("version_save",{note:"voorbeeldgegevens vóór wissen"})).catch(()=>{}).finally(()=>{S.d=leeg();delete S.i.demo;S.i.demo=false;VERS=null;save();tab="invoer";location.hash="#invoer";show()})});

// ---------- feedback: knop in de kopbalk, venster met een kort formulier ----------
function fbOpen(){if(document.getElementById("fb"))return;const d=document.createElement("div");d.id="fb";d.className="fbwrap";d.setAttribute("role","dialog");d.setAttribute("aria-modal","true");d.setAttribute("aria-labelledby","fb-h");
 d.innerHTML=`<div class="fbbox"><h2 id="fb-h">Feedback geven</h2><p>Mis je iets, werkt iets niet of heb je een vraag? We lezen alles en gebruiken het om Groepskompas beter te maken.</p>
<div class="fbkind" role="radiogroup" aria-label="Soort feedback">${[["idee","Idee"],["probleem","Iets werkt niet"],["vraag","Vraag"]].map(([k,l],i)=>`<label><input type="radio" name="fbk" value="${k}"${i==0?" checked":""}> ${l}</label>`).join("")}</div>
<label for="fb-msg" class="fbl">Je feedback</label><textarea id="fb-msg" rows="6" maxlength="2000" placeholder="Bijvoorbeeld: ik zou graag ook ... willen zien"></textarea>
<p class="note">Zet hier geen namen of andere gegevens van leerlingen in.</p>
<label class="check"><input type="checkbox" id="fb-ok" checked> Jullie mogen contact met mij opnemen over deze feedback (${esc(ME.email)})</label>
<p class="fbact"><button class="btn p" id="fb-send">Versturen</button> <button class="btn" id="fb-close">Annuleren</button> <span id="fb-out" class="out" aria-live="polite"></span></p></div>`;
 document.body.append(d);$("fb-msg").focus()}
function fbClose(){document.getElementById("fb")?.remove();document.getElementById("fb-open")?.focus()}
document.addEventListener("click",async e=>{const t=e.target;
 if(t.closest("#fb-open"))return fbOpen();
 if(t.id=="fb-close"||t.id=="fb")return fbClose();
 if(t.id=="fb-send"){const msg=$("fb-msg").value.trim(),kind=document.querySelector('input[name="fbk"]:checked')?.value,o=$("fb-out");
  if(msg.length<3){o.className="out no";o.textContent="Schrijf je feedback in het tekstvak.";return}
  t.disabled=true;try{await api("feedback",{kind,message:msg,contact:$("fb-ok").checked,page:tab});
   document.querySelector("#fb .fbbox").innerHTML=`<h2 id="fb-h">Dank je wel!</h2><p>Je feedback is verstuurd. We nemen het mee in de volgende verbeteringen.</p><p><button class="btn p" id="fb-close">Sluiten</button></p>`;document.getElementById("fb-close").focus()}
  catch(err){t.disabled=false;o.className="out no";o.textContent=err.message}}});
document.addEventListener("keydown",e=>{if(e.key=="Escape"&&document.getElementById("fb"))fbClose()});

// ---------- toetsaanbieder: Cito (standaard), IEP, Boom of DIA ----------
// Alle vier geven niveaus I t/m V, een vaardigheidsscore en referentieniveaus, dus de analyses blijven gelijk.
// Wat verschilt: de schaal van de vaardigheidsscore (dus de normen) en de namen van de toetsmomenten.
const LVS={
 cito:{n:"Cito (Leerling in beeld / LOVS)",k:"Cito",u:"Midden- en eindtoetsen, niveaus I t/m V en de vaardigheidsscore van Cito. De voorbeeldnormen voor de vaardigheidsscore staan op de Cito-schaal."},
 iep:{n:"IEP LVS",k:"IEP",u:"Vul bij midden de M-toets en bij eind de E-toets in, met de niveaus I t/m V en de vaardigheidsscore uit IEP. Die score heeft een eigen schaal: vul daarom bij de normen hieronder de eigen IEP-normen van de school in."},
 boom:{n:"Boom LVS",k:"Boom",u:"Boom LVS kan het hele jaar toetsen. Vul de toets rond januari/februari in bij midden en die rond juni bij eind, met de niveaus I t/m V en de vaardigheidsscore uit Boom. Die score heeft een eigen schaal: vul daarom bij de normen hieronder de eigen Boom-normen van de school in."},
 dia:{n:"DIA (Dia LVS)",k:"DIA",u:"Vul de middenmeting in bij midden en de eindmeting bij eind; voor groep 8 is de beginmeting de begintoets (B8). Zet de niveaugroepen in DIA op I t/m V, niet op A t/m E. DIA telt leerlingen met 2F of 1S ook mee bij 1F: trek die er bij 1F dus af. Een technischleestoets als Redzaamlezen is geen DMT; vul Technisch lezen (DMT) alleen in als de school de DMT afneemt. De vaardigheidsscore van DIA heeft een eigen schaal: vul daarom op de pagina Normen de eigen DIA-normen van de school in."}};
const lvs=()=>LVS[S.i.lvs]?S.i.lvs:"cito",lvsN=()=>LVS[lvs()].n,lvsK=()=>LVS[lvs()].k;
const vsLeeg=()=>Object.fromEntries(Object.keys(INST.vs).map(q=>[q,Array(7).fill(null)]));
const vsStd=o=>JSON.stringify(o)==JSON.stringify(INST.vs),vsNul=o=>Object.values(o).every(a=>a.every(x=>x==null));
function toetsen(){const c=lvs();
 return`<section id="lvs"><h2>Toetsen en leerlingvolgsysteem</h2><p>Kies met welk leerlingvolgsysteem de school toetst. Groepskompas werkt met de niveaus I t/m V, de gemiddelde vaardigheidsscore en de referentieniveaus. Die geven Cito, IEP, Boom en DIA alle vier.</p>
<div class="lvs" role="radiogroup" aria-label="Leerlingvolgsysteem">${Object.entries(LVS).map(([k,x])=>`<label class="opt${k==c?" on":""}"><input type="radio" name="lvs" value="${k}"${k==c?" checked":""}> ${x.n}${k=="cito"?" <span class=\"note\">(standaard)</span>":""}</label>`).join("")}</div>
<p class="note">${LVS[c].u}</p></section>`}
$("m").addEventListener("change",e=>{const t=e.target;if(t.name!="lvs")return;const was=lvs(),nu=t.value;if(!LVS[nu]||nu==was)return;
 if(nu=="cito"){delete S.i.lvs;if(vsNul(S.i.vs))S.i.vs=clone(INST.vs)}else{S.i.lvs=nu;if(vsStd(S.i.vs))S.i.vs=vsLeeg()}
 save();show()});

// expliciete menulabels die afwijken van de sectiekop op de pagina (menu en kop blijven zo ontkoppeld)
const NAVLABEL=(t,h)=>t=="ref"&&/^Percentage 1F/.test(h)?"Percentage 1F, 2F en 1S door de jaren":h;
// ---------- navigatie: zes hoofdtabbladen, elk met een uitklapmenu naar de onderdelen ----------
// Interne weergaven blijven bestaan (groep, cohort, dwars, team, account) met hun eigen #adres.
const GROEPEN=["groep","cohort","dwars"],INSTEL=["instellingen","team","account"];
const SLOT="Alleen voor intern begeleiders en directie";
const TOP=()=>[["start","Start"],["school","School"],["groepen","Groepen"],["ref","Referentieniveaus"],["invoer","Invoer"],["normen","Normen"],["instel","Instellingen"]].filter(([k])=>k=="groepen"||k=="instel"||k=="normen"?true:TABS.some(t=>t[0]==k));
const topOf=k=>GROEPEN.includes(k)?"groepen":INSTEL.includes(k)?"instel":k;
const gsub=()=>GROEPEN.includes(S.k.gsub)?S.k.gsub:"groep";
const isub=()=>"instellingen";
const hrefOf=k=>"#"+(HASH[k]||k);
const SUBNAAM={groep:"Groep door de jaren",cohort:"Cohort",dwars:"Dwarsdoorsnede: parallelgroepen vergelijken",instellingen:"Instellingen",normen:"Normen en bespreking",team:"Team",account:"Account en privacy"};
// onderdelen per hoofdtabblad: [label, weergave, doel] met doel = css-selector, "h2:N" (n-de kop) of "~tekst" (kop die zo begint)
// menu-items in dezelfde volgorde als de onderdelen op de pagina (van boven naar beneden), hooguit een handvol hoofdonderdelen
function navItems(t){
 if(t=="start")return[["Downloads: rapport, PowerPoint, groepsanalyses","start",".head .acts"],["Overzicht per vak en groep","start","table.mx"],["Naar de analyses","start",".go"]];
 if(t=="groepen")return GROEPEN.filter(k=>TABS.some(x=>x[0]==k)).map(k=>[SUBNAAM[k]+(k=="cohort"?": dezelfde leerlingen":k=="dwars"?"":": één groep door de jaren"),k,""]);
 if(t=="school"||t=="ref"){let m;try{m=M[t]()}catch(e){return[]}const L=[];if(m.kpi&&m.kpi.length)L.push(["Kerncijfers",t,".kpi"]);let n=0;
  for(const p of m.parts){const i=n++;if(p.chart2)n++;if(t=="ref"&&p.h.startsWith("Kerncijfers"))continue;L.push([NAVLABEL(t,p.h),t,"h2:"+i])}return L.slice(0,5)}
 if(t=="instel"){const L=[],I=TABS.some(x=>x[0]=="instellingen");
  if(I){if(IS_ADMIN)L.push(["Abonnement","instellingen","#abo"]);L.push(["Groepen per leerjaar en toetsen","instellingen","#pgroepen"],["Huisstijl en logo","instellingen","#hs"])}
  if(TABS.some(x=>x[0]=="team"))L.push(["Team","team",""]);L.push(["Account en privacy","account",""]);return L}
 if(t=="normen")return[["Normen en doelen","normen","~Niveaunormen"],["Groepsbespreking","normen","#gbv"],["Schoolbespreking","normen","#sbv"]];
 return[]}
const navHas=k=>{const n=navItems(k).length;return n>=(k=="ref"||k=="normen"?2:3)};
function navHtml(){const cur=topOf(tab);return TOP().map(([k,t])=>{if((k=="instel"||k=="normen")&&!CAN_EDIT)return`<div class="tb slot"><span class="tbl" aria-disabled="true" title="${SLOT}"><span aria-hidden="true">🔒</span> ${t}<span class="sr"> (${SLOT})</span></span></div>`;const def=k=="groepen"?gsub():k=="instel"?isub():k;
 return`<div class="tb" data-top="${k}"><a href="${hrefOf(def)}"${k==cur?' aria-current="page"':""}>${t}</a>${navHas(k)?`<button type="button" class="tbx" aria-expanded="false" aria-haspopup="true" aria-label="Onderdelen van ${esc(t)}"><span aria-hidden="true">▾</span></button><div class="dd" role="menu"></div>`:""}</div>`}).join("")}
const navFill=w=>{const dd=w.querySelector(".dd");if(!dd||dd.dataset.ok)return;dd.dataset.ok=1;dd.innerHTML=navItems(w.dataset.top).map(([l,k,s])=>`<button type="button" role="menuitem" data-nk="${k}" data-ns="${esc(s)}"${k==tab&&!s?' aria-current="true"':""}>${esc(l)}</button>`).join("")||`<span class="note">Geen onderdelen</span>`};
const navClose=x=>document.querySelectorAll("#nav .tb.open").forEach(w=>{if(w!==x){w.classList.remove("open");w.querySelector(".tbx")?.setAttribute("aria-expanded","false")}});
let PEND=null;
function navGo(k,s){navClose();PEND=s||null;if(k!=tab){location.hash=hrefOf(k)}else if(PEND){navScroll()}else scrollTo(0,0)}
function navScroll(){const s=PEND;PEND=null;if(!s)return;const m=$("m");let el=null;
 if(s.startsWith("h2:"))el=m.querySelectorAll("section h2")[+s.slice(3)];else if(s[0]=="~")el=[...m.querySelectorAll("h2")].find(h=>h.textContent.trim().startsWith(s.slice(1)));else el=m.querySelector(s);
 if(el){if(el.tagName=="DETAILS")el.open=true;el.scrollIntoView({block:"start",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});const f=el.matches("h2,h1")?el:el.querySelector("h2,h1,button,input,select,a");if(f){if(!f.matches("button,input,select,a"))f.tabIndex=-1;f.focus({preventScroll:true})}}}
function afterShow(){if(GROEPEN.includes(tab)&&S.k.gsub!==tab){S.k.gsub=tab;save()}if(PEND)setTimeout(navScroll,30)}
// subnavigatie bovenaan Groepen en Instellingen
function segHtml(){if(!GROEPEN.includes(tab))return"";const ks=GROEPEN.filter(k=>TABS.some(t=>t[0]==k));if(ks.length<2)return"";
 return`<div class="seg" role="navigation" aria-label="Weergaven van Groepen">${ks.map(k=>`<a href="${hrefOf(k)}"${k==tab?' aria-current="page"':""}>${SUBNAAM[k]}</a>`).join("")}</div><label class="segsel">Weergave<select id="segsel">${ks.map(k=>`<option value="${k}"${k==tab?" selected":""}>${k=="dwars"?"Dwarsdoorsnede":SUBNAAM[k]}</option>`).join("")}</select></label>`}
document.addEventListener("change",e=>{if(e.target.id=="segsel")location.hash=hrefOf(e.target.value)});
{const N=$("nav");
 N.addEventListener("mouseover",e=>{const w=e.target.closest(".tb");if(w)navFill(w)});
 N.addEventListener("focusin",e=>{const w=e.target.closest(".tb");if(w)navFill(w)});
 N.addEventListener("click",e=>{const b=e.target.closest(".tbx");if(b){const w=b.closest(".tb"),o=!w.classList.contains("open");navClose(w);navFill(w);w.classList.toggle("open",o);b.setAttribute("aria-expanded",String(o));if(o)w.querySelector(".dd button")?.focus();return}
  const it=e.target.closest(".dd button");if(it){navGo(it.dataset.nk,it.dataset.ns)}});
 N.addEventListener("keydown",e=>{const w=e.target.closest(".tb");if(!w)return;
  if(e.key=="Escape"){const o=w.classList.contains("open");navClose();w.classList.add("noh");setTimeout(()=>w.classList.remove("noh"),400);if(o||e.target.closest(".dd"))w.querySelector(".tbx")?.focus();return}
  if((e.key=="ArrowDown"||e.key=="ArrowUp")&&e.target.closest(".dd")){e.preventDefault();const B=[...w.querySelectorAll(".dd button")],i=B.indexOf(e.target);B[(i+(e.key=="ArrowDown"?1:B.length-1))%B.length]?.focus()}
  if(e.key=="ArrowDown"&&e.target.matches(".tbx")){e.preventDefault();e.target.click()}});
 document.addEventListener("click",e=>{if(!e.target.closest("#nav .tb"))navClose()});
 document.addEventListener("keydown",e=>{if(e.key=="Escape")navClose()});}

// ---------- dwarsdoorsnede: de parallelgroepen van één leerjaar naast elkaar, eventueel midden en eind en voorgaande jaren ----------
FN.dwars="Dwarsdoorsnede";PICK.dwars=["vak","pmet","gr","jaar","pnj"];
PK.pmet=()=>{if(!S.k.pmet)S.k.pmet=S.k.met;return sel("pmet","Meting",[...same(MET),["beide","Midden en eind"]])};
PK.pnj=()=>sel("pnj","Vergelijk met",[0,1,2,3,4,5,6,7,8,9,10].map(n=>[n,n==0?"Alleen dit schooljaar":n==1?"1 schooljaar ervoor":n+" schooljaren ervoor"]));
const PKL=["#007c80","#f28c28","#5a3fa0","#2d8a3e","#b03a6e","#4a5f5e"];
const licht=h=>{const n=parseInt(h.slice(1),16),m=x=>Math.round(x+(255-x)*.55);return"#"+[n>>16,n>>8&255,n&255].map(x=>m(x).toString(16).padStart(2,"0")).join("")};
M.dwars=function(){const{vak:v,gr:g}=S.k,beide=g!=8&&S.k.pmet=="beide",ms=g==8?["Midden"]:beide?MET:[MET.includes(S.k.pmet)?S.k.pmet:S.k.met],
  Jsel=SJ(),ji=JAREN.indexOf(Jsel),nj=Math.max(0,Math.min(10,+S.k.pnj||0)),W=PRINTMODE?printJaren(Jsel):JAREN.slice(Math.max(Math.min(FJ(),ji),ji-nj),ji+1),gn0=gn(g,ms[0]);
 const mnaam=m=>g==8?"begintoets (B8)":gem(m)+"meting",mk=m=>m=="Midden"?"M":"E",T="Dwarsdoorsnede: parallelgroepen vergelijken";
 const nmax=Math.max(1,...W.map(j=>npar(j,g))),L=LET.slice(0,nmax).split("");
 const B=[];for(const j of W){if(npar(j,g)<2)continue;for(const m of ms)for(const r of subsOf(j,m,v,g)){if(leegR(r))continue;B.push({j,m,l:r[14],naam:pname(g,r[14]),a:aggR([r]),nv:nVS(v,m,g)})}}
 const wat=ms.map(mnaam).join(" en "),leeg={title:T,sub:`${v}, ${gn0}`,kpi:[],parts:[]};
 if(nmax<2)return{...leeg,lead:`${gn0} heeft één groep. Stel bij Instellingen, onder Groepen per leerjaar, meerdere groepen in om ze hier te vergelijken.`};
 if(!B.length)return{...leeg,lead:`Voor ${L.map(l=>pname(g,l)).join(" en ")} zijn nog geen resultaten per groep ingevuld voor ${v}, ${wat}${W.length>1?`, ${W[0]} tot en met ${Jsel}`:`, ${Jsel}`}.`};
 const Y=[...new Set(B.map(x=>x.j))].sort(),lastJ=Y.at(-1),last=B.filter(x=>x.j==lastJ),lab=x=>x.naam+(beide?" "+mk(x.m):""),kleur=(x,i)=>beide&&x.m=="Midden"?licht(PKL[i]):PKL[i];
 const lastE=last.filter(x=>x.m==ms.at(-1)),best=lastE.filter(x=>isN(x.a.vs)).sort((a,b)=>b.a.vs-a.a.vs),vv=best.length>1&&best[0].a.vs-best.at(-1).a.vs>=.05?best[0].a.vs-best.at(-1).a.vs:null;
 let chart,h1;
 if(Y.length==1){const R=L.flatMap(l=>ms.map(m=>last.find(x=>x.l==l&&x.m==m)).filter(Boolean));
  chart={k:"vsbar",l:R.map(lab),v:R.map(x=>x.a.vs),nv:R.map(x=>x.nv),c:R.map(x=>isN(x.a.vs)&&x.nv&&x.a.vs<x.nv?C.o:C.d)};h1=46}
 else{const ser=[];L.forEach((l,i)=>ms.forEach(m=>ser.push({n:pname(g,l)+(beide?" "+gem(m).toLowerCase():""),c:beide&&m=="Midden"?licht(PKL[i]):PKL[i],v:Y.map(j=>B.find(x=>x.j==j&&x.l==l&&x.m==m)?.a.vs??null),lab:1})));
  for(const m of ms){const nv=nVS(v,m,g);if(nv)ser.push({n:"Norm "+(beide?gem(m).toLowerCase()+" ":"")+f1(nv).replace(",0",""),c:"#12302f",v:Y.map(()=>nv),dash:1,vol:1})}
  chart={k:"line",x:Y,s:ser};h1=58}
 const lastR=L.flatMap(l=>ms.map(m=>last.find(x=>x.l==l&&x.m==m)).filter(Boolean));
 return{title:T,sub:`${v}, ${gn0}, ${wat}`,
  lead:`De groepen van ${gn0.toLowerCase()} naast elkaar${Y.length>1?`, ${Y[0]} tot en met ${lastJ}`:`, ${lastJ}`}${beide?", midden en eind":""}. `+(vv!=null?`${beide?"Bij de eindmeting":"In "+lastJ} scoort ${best[0].naam} het hoogst (${f1(best[0].a.vs)}), ${best.at(-1).naam} het laagst (${f1(best.at(-1).a.vs)}): een verschil van ${f1(vv)} punten. `:"")+"Elke groep heeft andere leerlingen; kijk ook naar het aantal leerlingen en de verdeling over de niveaus.",
  kpi:lastE.slice(0,4).map(x=>[x.naam+", "+lastJ+(beide?" eind":""),f1(x.a.vs),(x.nv?"norm "+f1(x.nv).replace(",0","")+" · ":"")+x.a.n+" leerlingen",tVS(x.a.vs,x.nv)]),
  parts:[{h:`Gemiddelde vaardigheidsscore per groep${Y.length>1?" door de jaren":", "+lastJ}`,chart,h1,
   chart2:{h:`Verdeling over de niveaus, ${lastJ}`,k:"stack",l:lastR.map(lab),n:NLG,c:NC,v:lastR.map(x=>x.a.niv),mk:[],per:1},h2:14+lastR.length*7.4,f:20,
   head:["Schooljaar",...(beide?["Meting"]:[]),"Groep","Aantal lln","Gem. VS","Norm VS",...NIV],
   rows:B.map(x=>({c:[c(x.j),...(beide?[c(gem(x.m))]:[]),c(x.naam),c(x.a.n||"–"),c(f1(x.a.vs),tVS(x.a.vs,x.nv)),c(x.nv?f1(x.nv).replace(",0",""):"–"),...x.a.niv.map(y=>c(pc(y)))]})),
   note:(beide&&Y.length>1?"Lichte kleur: middenmeting, volle kleur: eindmeting. ":"")+"Kies bij 'vergelijk met' of je alleen dit schooljaar bekijkt of ook voorgaande jaren. "+(g==8?G8:"")}]}};
// staafgrafiek van de vaardigheidsscore per groep met de norm als streepje
CH.vsbar=function(g,d,x,y,w,h,u){const y0=legend(g,[["Norm behaald",C.d],["Norm niet behaald",C.o],["Norm van de school",g.ink,1]],x,y+u,w,u)+u*.9,V=[...d.v,...d.nv].filter(isN);
 if(!d.v.some(isN)){g.text("Geen gegevens voor deze keuze",x+w/2,y+h/2,u*1.2,g.mut,0,"middle");return}
 const mn=Math.min(...V),mx=Math.max(...V),sp=Math.max(mx-mn,10),st=[1,2,5,10,20,25,50,100].find(s=>sp/s<=5)||100,lo=Math.max(0,Math.floor((mn-sp*.3)/st)*st),hi=Math.ceil((mx+st*.3)/st)*st;
 const L=x+u*3.2,R=x+w,B=y+h-u*2,Y=v=>B-(B-y0)*(v-lo)/(hi-lo),gw=(R-L)/d.l.length,bw=Math.min(gw*.62,u*5.5);
 for(let v=lo;v<=hi+1e-9;v+=st){g.path([[L,Y(v)],[R,Y(v)]],g.line,u*.08);g.text(String(v),L-u*.5,Y(v)+u*.35,u,g.mut,0,"end")}
 d.l.forEach((t,i)=>{const cx=L+gw*(i+.5),v=d.v[i];if(isN(v)){g.rect(cx-bw/2,Y(v),bw,B-Y(v),d.c[i]);g.text(f1(v),cx,Y(v)-u*.45,u*.9,g.ink,1,"middle")}
  if(isN(d.nv[i]))g.path([[cx-bw*.62,Y(d.nv[i])],[cx+bw*.62,Y(d.nv[i])]],g.ink,u*.22,1);
  g.text(t,cx,B+u*1.5,u*(gw<u*4?.8:1),g.mut,0,"middle")})};

// ---------- meerdere groepen per leerjaar (bv. 4A en 4B) ----------
// De resultaten per groep staan in S.p: [jaar, meting, vak, groep, aantal, I..V, vs, nog niet 1F, 1F, 2F/1S, letter].
// Het leerjaartotaal in S.d wordt daaruit berekend, zodat alle analyses op leerjaarniveau blijven werken.
const LET="ABCDEF";
if(!Array.isArray(S.p))S.p=[];
function pkey(r){return[...r.slice(0,4),r[14]].join("|")}
function npar(j,g){const n=S.i.pg?.[g];if(Array.isArray(n)&&n.length>1)return Math.min(6,n.length);const x=S.i.par?.[j]?.[g];return x>1&&x<=6?x:1}
const pname=(g,l)=>{const n=S.i.pg?.[g],i=LET.indexOf(l);return Array.isArray(n)&&n[i]?n[i]:g+l};
const prow=(j,m,v,g,l)=>S.p.find(r=>r[0]==j&&r[1]==m&&r[2]==v&&r[3]==g&&r[14]==l);
const subsOf=(j,m,v,g)=>S.p.filter(r=>r[0]==j&&r[1]==m&&r[2]==v&&r[3]==g&&LET.indexOf(r[14])>-1&&LET.indexOf(r[14])<npar(j,g)).sort((a,b)=>a[14]<b[14]?-1:1);
const leegR=r=>!r.slice(4,14).some(isN);
// zorgt dat er per groep een rij is; staan er nog geen groepsgegevens maar wel een leerjaartotaal, dan gaat dat naar groep A (er gaat niets verloren)
function ensureP(j,m,v,g){const d=S.d.find(r=>r[0]==j&&r[1]==m&&r[2]==v&&r[3]==g);for(let i=0;i<npar(j,g);i++){const l=LET[i];if(!prow(j,m,v,g,l))S.p.push([j,m,v,g,null,null,null,null,null,null,null,null,null,null,l])}
 const R=subsOf(j,m,v,g);if(d&&!leegR(d)&&R.every(leegR)){const a=R[0];for(let i=4;i<14;i++)a[i]=d[i];if(xOf(d)&&!xOf(a))xSet(a,xOf(d))}}
function sumUp(j,m,v,g){const R=subsOf(j,m,v,g),d=S.d.find(r=>r[0]==j&&r[1]==m&&r[2]==v&&r[3]==g);if(!d||!R.length)return;
 const s=i=>{const x=R.filter(r=>isN(r[i]));return x.length?x.reduce((t,r)=>t+r[i],0):null};for(const i of[4,5,6,7,8,9,11,12,13])d[i]=s(i);
 const w=R.filter(r=>isN(r[10])&&isN(r[4])&&r[4]>0),nw=w.reduce((t,r)=>t+r[4],0);d[10]=nw?Math.round(w.reduce((t,r)=>t+r[10]*r[4],0)/nw*10)/10:null}
// zelfde berekening als agg(), maar voor losse rijen (één groep)
function aggR(R){const sum=g=>R.reduce((t,r)=>t+(g(r)||0),0),n=sum(r=>r[4]),nv=sum(r=>isN(r[10])?r[4]:0),niv=[5,6,7,8,9].map(i=>n?sum(r=>r[i])/n:null),V=R.filter(r=>isN(r[10]));
 const ref=R.filter(r=>[11,12,13].some(i=>isN(r[i]))),rs=i=>ref.reduce((t,r)=>t+(r[i]||0),0),a=rs(11),b=rs(12),c=rs(13),rn=a+b+c;
 return{n,vs:nv?sum(r=>isN(r[10])?r[10]*r[4]:0)/nv:null,niv,raw:V.length?V.reduce((t,r)=>t+r[10],0)/V.length:null,ref:{n:rn,a,b,c,pa:rn?a/rn:null,p1:rn?(b+c)/rn:null,p2:rn?c/rn:null}}}
// Instellingen: aantal groepen per leerjaar met eigen namen (geldt voor de hele school, alle schooljaren)
const pgN=g=>{const n=S.i.pg?.[g];return Array.isArray(n)&&n.length>1?n.length:Math.max(1,...JAREN.map(j=>{const x=S.i.par?.[j]?.[g];return x>1&&x<=6?x:1}))};
function parBox(){const ed=CAN_EDIT?"":" disabled";return`<section id="pgroepen"><h2>Groepen per leerjaar</h2><p>Heeft een leerjaar meer groepen, zoals 3A en 3B? Kies het aantal en geef elke groep de naam die jullie gebruiken, bijvoorbeeld "3A" of "3 Noord". Bij Invoer vul je dan per groep de resultaten in; Groepskompas telt ze op tot het leerjaar en je kunt ze vergelijken bij Groepen.</p>
<div class="pgl">${GR.map(g=>{const n=pgN(g);return`<div class="pgr"><label>Groep ${g}<select data-par="${g}"${ed} aria-label="Aantal groepen in leerjaar ${g}">${[1,2,3,4,5,6].map(k=>`<option value="${k}"${n==k?" selected":""}>${k==1?"1 groep":k+" groepen"}</option>`).join("")}</select></label>${n>1?`<span class="pgn">${LET.slice(0,n).split("").map((l,i)=>`<label class="vhl"><span>Naam groep ${g}${l}</span><input data-pgn="${g}" data-pi="${i}" maxlength="30" value="${esc(pname(g,l))}"${ed}></label>`).join("")}</span>`:""}</div>`}).join("")}</div>
<p class="note">Een combinatiegroep (bijvoorbeeld 3/4) hoef je niet apart aan te geven: vul de leerlingen van groep 3 in bij groep 3 en die van groep 4 bij groep 4.</p></section>`}
function parHint(){const meer=GR.filter(g=>npar(S.k.jaar,g)>1);return`<p class="note pnote">${meer.length?`Meerdere groepen: ${meer.map(g=>LET.slice(0,npar(S.k.jaar,g)).split("").map(l=>esc(pname(g,l))).join(", ")).join(" · ")}. `:"Heeft een leerjaar meer groepen, zoals 3A en 3B? "}Het aantal groepen en hun namen stel je in bij <a href="#instellingen">Instellingen</a>.</p>`}
function pgItems(){return[]}
const fv=(v,q)=>v==null?"–":q==10?String(v).replace(".",","):v;
// rijen van één leerjaar met meerdere groepen: per groep invullen, daaronder het berekende totaal
function parRows(r,i){const[j,m,v,g]=r;ensureP(j,m,v,g);sumUp(j,m,v,g);xSum(j,m,v,g);const b8=g==8?" (B8)":"";
 return subsOf(j,m,v,g).map(pr=>{const pi=S.p.indexOf(pr),k=ctrl(pr);return`<tr class="sub"><td><b>${esc(pname(g,pr[14]))}${b8}</b></td>${xCells("p",pi,pr,pname(g,pr[14]))}${HI.map((h,q)=>q?`<td>${inp(`p-${pi}-${q+4}`,pr[q+4],`${pname(g,pr[14])}, ${h}`,q>6&&(g<REFV||v==DMT)?"disabled":`data-si="${pi}" data-q="${q+4}"`)}</td>`:"").join("")}<td><span class="tag ${k[0]}" id="cp-${pi}">${k[1]}</span></td></tr><tr class="fout" id="fp-${pi}"${k[2]?"":" hidden"}><td colspan="${HI.length+3}">${k[2]||""}</td></tr>`}).join("")
 +`<tr class="ptot"><td><b>Groep ${g} totaal${b8}</b><br><span class="note">berekend</span></td>${HI.map((h,q)=>`<td id="t-${i}-${q+4}">${fv(q?r[q+4]:tOf(r),q+4)}</td>${q?"":`<td id="tx-${i}">${xOf(r)||"–"}</td>`}`).join("")}<td>${(k=>`<span class="tag ${k[0]}" id="c-${i}">${k[1]}</span>`)(ctrl(r))}</td></tr>`}
$("m").addEventListener("change",e=>{const t=e.target;if(!t.dataset.par||!CAN_EDIT)return;const g=+t.dataset.par,n=+t.value;if(!(n>=1&&n<=6))return;
 S.i.pg=S.i.pg||{};const oud=Array.isArray(S.i.pg[g])?S.i.pg[g]:[];
 if(n>1)S.i.pg[g]=LET.slice(0,n).split("").map((l,i)=>oud[i]||g+l);else delete S.i.pg[g];
 // de oude instelling per schooljaar vervalt voor dit leerjaar; gegevens per groep blijven bewaard
 if(S.i.par)for(const j in S.i.par){delete S.i.par[j][g];if(!Object.keys(S.i.par[j]).length)delete S.i.par[j]}
 save();show();setTimeout(()=>document.querySelector(`[data-par="${g}"]`)?.focus(),30)});
$("m").addEventListener("input",e=>{const t=e.target;if(t.dataset.pgn==null||!CAN_EDIT)return;const g=+t.dataset.pgn,i=+t.dataset.pi;if(!Array.isArray(S.i.pg?.[g]))return;S.i.pg[g][i]=t.value.slice(0,30).trim()||g+LET[i];save()});
$("m").addEventListener("input",e=>{const t=e.target,D=t.dataset;if(D.si==null||!CAN_EDIT)return;const n=num(t.value),bad=n===undefined||(+D.q!=10&&n!=null&&!Number.isInteger(n));t.setAttribute("aria-invalid",bad);t.style.borderColor=bad?"var(--no)":"";if(bad)return;
 const pr=S.p[+D.si];if(!pr)return;pr[+D.q]=n;const k=ctrl(pr),o=$("cp-"+D.si);if(o){o.className="tag "+k[0];o.textContent=k[1]}const fo=$("fp-"+D.si);if(fo){fo.hidden=!k[2];fo.firstChild.textContent=k[2]||""}
 sumUp(pr[0],pr[1],pr[2],pr[3]);const di=S.d.findIndex(r=>r[0]==pr[0]&&r[1]==pr[1]&&r[2]==pr[2]&&r[3]==pr[3]);if(di>-1){const d=S.d[di];for(let q=4;q<14;q++){const c=$(`t-${di}-${q}`);if(c)c.textContent=fv(q==4?tOf(d):d[q],q)}const kt=ctrl(d),ot=$("c-"+di);if(ot){ot.className="tag "+kt[0];ot.textContent=kt[1]}}save()});

// ---------- abonnement (alleen directie) en verwijzen ("Tip een collega") ----------
const eur=x=>"€ "+(Math.round(x*100)/100).toLocaleString("nl-NL",{minimumFractionDigits:Number.isInteger(Math.round(x*100)/100)?0:2,maximumFractionDigits:2});
const datum=s=>s?new Date(s.replace(" ","T")).toLocaleDateString("nl-NL",{day:"numeric",month:"long",year:"numeric"}):"";
function aboHtml(){return`<section id="abo"><h2>Abonnement</h2><div id="abo-in"><p class="note">Abonnement laden…</p></div></section>`}
let ABO=null;
function aboRender(){const b=$("abo-in");if(!b||!ABO)return;const A=ABO,n=A.pupils,p=A.price||1,ex=n?n*p:null,inc=ex==null?null:ex*(1+(A.vat||21)/100);
 const plan=A.plan=="proef"?`<p><b>Eerste meting gratis</b>${A.free_until?` (tot en met ${datum(A.free_until)})`:""}. Daarna ${eur(p)} per leerling in groep 3 t/m 8 per schooljaar, excl. btw (${eur(p*(1+(A.vat||21)/100))} incl. btw), met één factuur per schooljaar.${A.cancel_before?` Opzeggen kan kosteloos tot ${datum(A.cancel_before)}.`:""}</p>`
  :`<p><b>Kostenvrij.</b> Je school gebruikt Groepskompas nu zonder kosten. Verandert dat, dan hoor je het ruim van tevoren en beslis je zelf of je doorgaat.</p>`;
 b.innerHTML=`${plan}
<div class="abo-n"><label for="abo-n">Aantal leerlingen in groep 3 t/m 8</label><div class="row"><input id="abo-n" type="number" inputmode="numeric" min="1" max="2000" value="${n??""}"><button class="btn" id="abo-save">Opslaan</button><span id="abo-out" class="out" aria-live="polite"></span></div>
<p class="note">Je betaalt alleen voor de leerlingen waarvoor je Groepskompas gebruikt; groep 1 en 2 tellen niet mee.</p></div>
<p class="abo-som">${ex==null?"Vul het aantal leerlingen in om het jaarbedrag te zien.":`${n} leerlingen × ${eur(p)} = <b>${eur(inc)} per schooljaar incl. ${A.vat||21}% btw</b> (${eur(ex)} excl. btw)`}</p>
<h3>Facturen</h3>${A.invoices&&A.invoices.length?`<ul>${A.invoices.map(f=>`<li>${esc(f.number)} · ${esc(f.date)} · ${eur(f.amount)}</li>`).join("")}</ul>`:`<p class="note">Nog geen facturen. Zodra er een factuur is, vind je hem hier.</p>`}
<p class="note">Wil je opzeggen of heb je een vraag over je abonnement? Mail naar <a href="mailto:${esc(BOOT.billing||BOOT.contact)}?subject=${encodeURIComponent("Abonnement Groepskompas")}">${esc(BOOT.billing||BOOT.contact)}</a>.</p>`}
async function aboLoad(){if(!IS_ADMIN||!$("abo-in"))return;try{ABO=await api("abonnement");aboRender()}catch(e){$("abo-in").innerHTML=`<p class="note">${esc(e.message)}</p>`}}
{const _as=afterShow;afterShow=function(){_as();aboLoad()}}
document.addEventListener("click",async e=>{const t=e.target;if(t.id!="abo-save")return;const o=$("abo-out"),v=$("abo-n").value.trim();
 if(!/^\d+$/.test(v)||+v<1||+v>2000){o.className="out no";o.textContent="Vul een aantal tussen 1 en 2000 in.";return}
 t.disabled=true;try{ABO=await api("abonnement_save",{pupils:+v});aboRender();const o2=$("abo-out");if(o2){o2.className="out ok";o2.textContent="Opgeslagen."}}catch(err){o.className="out no";o.textContent=err.message;t.disabled=false}});
// Tip een collega: alleen de openbare homepage, nooit gegevens of pagina's van de eigen school
const TIP=()=>BOOT.tip||location.origin+location.pathname.replace(/[^/]*$/,"");
const tipTekst=()=>"Ik gebruik Groepskompas voor onze toetsanalyses en de teambespreking. Misschien ook iets voor jouw school? De eerste meting is gratis: "+TIP();
function tipOpen(){if(document.getElementById("tip"))return;const d=document.createElement("div");d.id="tip";d.className="fbwrap";d.setAttribute("role","dialog");d.setAttribute("aria-modal","true");d.setAttribute("aria-labelledby","tip-h");
 d.innerHTML=`<div class="fbbox"><h2 id="tip-h">Tip een collega</h2><p>Ken je een intern begeleider of schoolleider op een andere school die hier ook iets aan heeft? Stuur de website door. Je deelt alleen de algemene website, niets van je eigen school.</p>
<p class="fbact">${navigator.share?`<button class="btn p" id="tip-share">Delen…</button>`:""}<a class="btn" href="mailto:?subject=${encodeURIComponent("Tip: Groepskompas voor je toetsanalyses")}&body=${encodeURIComponent("Hoi,\n\n"+tipTekst()+"\n")}">Mail</a><a class="btn" href="https://wa.me/?text=${encodeURIComponent(tipTekst())}" target="_blank" rel="noopener">WhatsApp</a><button class="btn" id="tip-copy">Link kopiëren</button></p>
<label class="fbl" for="tip-url">Link naar de website</label><input id="tip-url" class="copy" readonly value="${esc(TIP())}">
<p class="fbact"><button class="btn" id="tip-close">Sluiten</button> <span id="tip-out" class="out" aria-live="polite"></span></p></div>`;
 document.body.append(d);d.querySelector("button,a").focus()}
function tipClose(){document.getElementById("tip")?.remove();document.getElementById("tip-open")?.focus()}
document.addEventListener("click",async e=>{const t=e.target;
 if(t.closest("#tip-open"))return tipOpen();
 if(t.id=="tip-close"||t.id=="tip")return tipClose();
 if(t.id=="tip-share"){try{await navigator.share({title:"Groepskompas",text:tipTekst(),url:TIP()})}catch(err){}return}
 if(t.id=="tip-copy"){const o=$("tip-out");try{await navigator.clipboard.writeText(TIP());o.className="out ok";o.textContent="Link gekopieerd."}catch(err){$("tip-url").select();o.className="out";o.textContent="Kopieer de link hierboven."}}});
document.addEventListener("keydown",e=>{if(e.key=="Escape"&&document.getElementById("tip"))tipClose()});

// ---------- schoollogo: upload door de directie, in PDF's en PowerPoint (niet in de webinterface) ----------
let SLOGO=null; // {d: data-URL, r: breedte/hoogte}
function setSLogo(d){SLOGO=null;if(!d)return;const i=new Image();i.onload=()=>{SLOGO={d,r:i.naturalWidth/i.naturalHeight||1};
 if(document.getElementById("slp"))show()};i.src=d}
// kop rechts in elke PDF-pagina: schoollogo (max. 10 mm hoog, verhouding blijft) rechts uitgelijnd boven de schoolnaam, daaronder de datum
function schoolHead(g,xr,y){const dt=new Date().toLocaleDateString("nl-NL",{day:"numeric",month:"long",year:"numeric"});
 if(SLOGO&&g.img){schoolLogo(g,xr,y-4.6,10);g.text(S.i.school,xr,y+9.6,3.8,g.ink,1,"end");g.text(dt,xr,y+14,3.2,g.mut,0,"end")}
 else{g.text(S.i.school,xr,y+6.5,3.8,g.ink,1,"end");g.text(dt,xr,y+12,3.2,g.mut,0,"end")}}
function schoolLogo(g,xr,y,h){if(!SLOGO||!g.img)return;const w=Math.min(h*SLOGO.r,h*3);g.img(SLOGO.d,xr-w,y+(h-w/SLOGO.r)/2,w,w/SLOGO.r)}
function logoBlock(){return`<div class="slb" id="slp"><h3>Logo van de school</h3><p class="note">Komt boven de schoolnaam in de PDF-rapporten, de groepsanalyses en de PowerPoint. Het logo van Groepskompas blijft daarnaast staan. PNG of JPG.</p>
<div class="slrow">${SLOGO?`<img src="${SLOGO.d}" alt="Huidig logo van de school" class="slprev">`:`<span class="slleeg">Nog geen logo</span>`}
${IS_ADMIN?`<label class="btn" for="sl-file">${SLOGO?"Ander logo kiezen":"Logo uploaden"}</label><input type="file" id="sl-file" accept="image/png,image/jpeg" class="vh">${SLOGO?`<button class="btn" id="sl-del">Logo verwijderen</button>`:""}`:`<span class="note">Alleen de directie kan het logo wijzigen.</span>`}
<span id="sl-out" class="out" aria-live="polite"></span></div></div>`}
{const _hs=huisstijl;huisstijl=function(){const h=_hs(),i=h.lastIndexOf("</section>");return i<0?h+logoBlock():h.slice(0,i)+logoBlock()+h.slice(i)}}
// verkleinen in de browser (max 400 px), daarna controleert de server het nog eens
function slShrink(file){return new Promise((ok,no)=>{if(!/^image\/(png|jpeg)$/.test(file.type))return no(new Error("Kies een PNG- of JPG-bestand."));if(file.size>8e6)return no(new Error("Dit bestand is te groot (meer dan 8 MB)."));
 const u=URL.createObjectURL(file),i=new Image();i.onload=()=>{URL.revokeObjectURL(u);const s=Math.min(1,400/Math.max(i.naturalWidth,i.naturalHeight)),c=document.createElement("canvas");c.width=Math.max(1,Math.round(i.naturalWidth*s));c.height=Math.max(1,Math.round(i.naturalHeight*s));
  const x=c.getContext("2d");if(file.type=="image/jpeg"){x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height)}x.drawImage(i,0,0,c.width,c.height);let d=c.toDataURL(file.type=="image/png"?"image/png":"image/jpeg",.9);
  if(d.length>400000)d=c.toDataURL("image/jpeg",.82);if(d.length>400000)return no(new Error("Het logo is na verkleinen nog te groot. Probeer een eenvoudiger afbeelding."));ok(d)};
 i.onerror=()=>{URL.revokeObjectURL(u);no(new Error("Dit bestand kan niet worden gelezen als afbeelding."))};i.src=u})}
document.addEventListener("change",async e=>{if(e.target.id!="sl-file")return;const f=e.target.files[0],o=$("sl-out");if(!f)return;o.className="out";o.textContent="Bezig…";
 try{const d=await slShrink(f);const r=await api("logo_save",{data:d});setSLogo(r.logo)}catch(err){o.className="out no";o.textContent=err.message}});
document.addEventListener("click",async e=>{if(e.target.id!="sl-del")return;if(!confirm("Het logo van de school verwijderen?"))return;try{await api("logo_delete",{});setSLogo(null);show()}catch(err){$("sl-out").className="out no";$("sl-out").textContent=err.message}});

// ---------- niet meegetelde leerlingen (bv. doublures of korter dan een jaar in Nederland) ----------
// r[4] is het aantal leerlingen IN DE ANALYSE (daar rekenen alle analyses mee). Leerlingen in de groep = r[4] + niet in de analyse.
// S.x bewaart het aantal niet meegetelde leerlingen per "jaar|meting|vak|groep|letter" ('' = het hele leerjaar).
const xk=r=>[r[0],r[1],r[2],r[3],r[14]||""].join("|");
const xOf=r=>(S.x&&S.x[xk(r)])||0;
const xSet=(r,n)=>{S.x=S.x||{};const k=xk(r);if(n>0)S.x[k]=n;else delete S.x[k]};
const tOf=r=>isN(r[4])?r[4]+xOf(r):null;
// het niet meegetelde aantal van een leerjaar met meerdere groepen = som van de groepen
function xSum(j,m,v,g){const R=subsOf(j,m,v,g);if(!R.length)return;const d=S.d.find(r=>r[0]==j&&r[1]==m&&r[2]==v&&r[3]==g);if(d)xSet(d,R.reduce((t,r)=>t+xOf(r),0))}
// verschil-tekst voor de controle
const xNoem=(r)=>{const x=xOf(r);return x?`${r[4]} in de analyse (${tOf(r)} in de groep, ${x} niet in de analyse)`:`${r[4]} in de groep`};
// cellen "Getoetst" en "Niet meegeteld" voor een invoerrij; kind "d" = leerjaar, "p" = groep binnen een leerjaar
function xCells(kind,i,r,lab){const x=xOf(r),ed=CAN_EDIT?"":" disabled";
 return`<td>${inp(`${kind=="d"?"i":"p"}-${i}-4`,tOf(r),`${lab}, leerlingen in de groep`,`data-gt="${kind}:${i}"${ed}`)}</td><td>${inp(`x-${kind}-${i}`,x||null,`${lab}, niet in de analyse`,`data-xx="${kind}:${i}" class="xin"${ed}`)}<span class="xa" id="xa-${kind}-${i}">${xA(r)}</span></td>`}
function xA(r){return isN(r[4])&&xOf(r)?r[4]+" in de analyse":""}
const HX=["Leerlingen in de groep","Niet in de analyse",...HI.slice(1)];
const xUitleg=`<p class="note"><b>Leerlingen in de groep:</b> alle leerlingen van de groep die de toets maakten. <b>Niet in de analyse:</b> leerlingen die je niet meeneemt, bijvoorbeeld doublures of leerlingen die korter dan een jaar in Nederland wonen. Groepskompas rekent zelf uit hoeveel leerlingen in de analyse zitten; vul bij de niveaus I t/m V, de vaardigheidsscore en de referentieniveaus alleen hun resultaten in.</p>`;
// kort zinnetje voor overzichten: "24 getoetst, 2 niet meegeteld" (alleen als er niet meegetelde leerlingen zijn)
function xTekst(j,m,v,gs){let t=0,n=0;for(const g of gs){const d=S.d.find(r=>r[0]==j&&r[1]==m&&r[2]==v&&r[3]==g);if(!d||!isN(d[4]))continue;const x=xOf(d);t+=d[4]+x;n+=x}return n?`${t} in de groep, ${n} niet in de analyse`:""}
function xDiff(){const a=S.x||{},b=(last&&last.xo)||{},out=[];for(const k of new Set([...Object.keys(a),...Object.keys(b)])){if((a[k]||0)===(b[k]||0))continue;const p=k.split("|");out.push([p[0],p[1],p[2],+p[3],p[4]||"",a[k]||0])}return out}
function xRefresh(kind,i){const r=kind=="d"?S.d[i]:S.p[i];if(!r)return;const xe=$(`xa-${kind}-${i}`);if(xe)xe.textContent=xA(r);const k=ctrl(r),o=$(kind=="d"?"c-"+i:"cp-"+i),f=$(kind=="d"?"f-"+i:"fp-"+i);if(o){o.className="tag "+k[0];o.textContent=k[1]}if(f){f.hidden=!k[2];f.firstChild.textContent=k[2]||""}
 if(kind=="p"){sumUp(r[0],r[1],r[2],r[3]);xSum(r[0],r[1],r[2],r[3]);const di=S.d.findIndex(d=>d[0]==r[0]&&d[1]==r[1]&&d[2]==r[2]&&d[3]==r[3]);if(di>-1){const d=S.d[di];for(let q=4;q<14;q++){const c=$(`t-${di}-${q}`);if(c)c.textContent=fv(q==4?tOf(d):d[q],q)}const cx=$("tx-"+di);if(cx)cx.textContent=xOf(d)||"–";const kt=ctrl(d),ot=$("c-"+di);if(ot){ot.className="tag "+kt[0];ot.textContent=kt[1]}}}}
$("m").addEventListener("input",e=>{const t=e.target,D=t.dataset;if((D.gt==null&&D.xx==null)||!CAN_EDIT)return;
 const[kind,si]=(D.gt||D.xx).split(":"),i=+si,r=kind=="d"?S.d[i]:S.p[i];if(!r)return;const n=num(t.value);
 let bad=n===undefined||(n!=null&&(!Number.isInteger(n)||n<0||n>999));const x=xOf(r),T=tOf(r);
 if(!bad&&D.gt!=null){if(n!=null&&n<x)bad=true;else r[4]=n==null?null:n-x}
 else if(!bad){const nx=n||0;if(T!=null&&nx>T)bad=true;else{xSet(r,nx);if(T!=null)r[4]=T-nx}}
 t.setAttribute("aria-invalid",bad);t.style.borderColor=bad?"var(--no)":"";t.title=bad?(D.gt!=null?"Het aantal leerlingen in de groep kan niet kleiner zijn dan het aantal dat niet in de analyse zit.":"Er kunnen niet meer leerlingen buiten de analyse vallen dan er in de groep zitten."):"";if(bad)return;
 xRefresh(kind,i);save()});

// ---------- downloads: keuzes voor het volledige rapport en de PowerPoint, laatste downloads ----------
// Jarenregel: in alle downloads alle schooljaren met gegevens, maximaal de laatste 5 (printJaren, PRINTMODE).
// Laatste downloads: de server bewaart per school alleen de instellingen en een korte omschrijving, nooit het document.
const RDEF={school:true,groep:false,cohort:false,dwars:false,ref:true};
let RAPP=null; // keuze voor het volledige rapport tijdens het maken
const kKey=w=>"gk-keuze-"+w+"-"+(ME.id||ME.email||"");
function keuze(w,def){let o=null;try{o=JSON.parse(localStorage.getItem(kKey(w))||"null")}catch(e){}const r={...def};if(o&&typeof o=="object")for(const k in def)if(typeof o[k]=="boolean")r[k]=o[k];return r}
function keuzeBewaar(w,o){try{localStorage.setItem(kKey(w),JSON.stringify(o))}catch(e){}}
const metSom=(m,mb)=>mb?"midden en eind":gem(m)+"meting";
function jarenSom(j){const J=printJaren(JAREN.includes(j)?j:SJ());return J.length>1?` · ${J[0]} t/m ${J.at(-1)}`:""}
// leerjaren met parallelgroepen in de printjaren
function dwarsGr(j=SJ()){const J=printJaren(j);return GR.filter(g=>J.some(y=>npar(y,g)>1))}
function pptDwarsGr(j,v,m){return printJaren(j).length?GR.filter(g=>printJaren(j).some(y=>npar(y,g)>1&&subsOf(y,g==8?"Midden":m,v,g).some(r=>!leegR(r)))):[]}
// cohorten van de huidige groepen 3 t/m 8 (uitstroomjaar groep 8), alleen als er gegevens zijn
function cohorten(){const E=+SJ().slice(5),v=S.k.vak;return GR.map(g=>({g,c:E+8-g})).filter(({c})=>GR.some(g2=>(g2==8?["Midden"]:MET).some(mm=>{const e=c-8+g2,j=(e-1)+"-"+e;return JAREN.includes(j)&&isN(agg({j,m:mm,v,g:g2}).vs)})))}
function rapModels(o=RAPP||keuze("rapport",RDEF)){return printSync(()=>rapModels0(o))}
function rapModels0(o){const k0={...S.k},out=[];
 try{if(o.school)out.push(...models0("school"));
  if(o.groep)for(const g of GR){S.k.gr=g;S.k.gb=!!k0.mb&&g<8;out.push(M.groep())}
  if(o.cohort)for(const{g,c}of cohorten()){S.k.coh=c;const m=M.cohort();out.push({...m,title:`${m.title} (nu groep ${g})`})}
  if(o.dwars)for(const g of dwarsGr()){S.k.gr=g;out.push(M.dwars())}
  if(o.ref&&S.k.vak!==DMT)out.push(M.ref())}
 finally{for(const k of Object.keys(S.k))if(!(k in k0))delete S.k[k];Object.assign(S.k,k0)}
 return out.length?out:models0("school")}
function rapSom(s){const o=s.o,d=[o.school&&"school",o.groep&&"alle groepen door de jaren",o.cohort&&"cohorten",o.dwars&&"dwarsdoorsnede",o.ref&&s.vak!==DMT&&"referentieniveaus"].filter(Boolean);
 return`${s.vak}, ${metSom(s.met,s.mb)} ${s.jaar}: ${d.join(", ")||"school"}`+jarenSom(s.jaar)}
function rapRec(){const o=RAPP||keuze("rapport",RDEF),s={vak:S.k.vak,met:S.k.met,jaar:S.k.jaar,mb:!!S.k.mb,o:{...o}};return{s,sum:rapSom(s)}}
function pptSom(P){const o=P.o,V=pptVakken(P),d=[o.school&&"trend van de school",o.groepen&&"groepen",o.dwars&&V.some(v=>pptDwarsGr(P.jaar,v,P.met).length)&&"dwarsdoorsnede",o.ref&&V.some(v=>v!==DMT)&&"referentieniveaus",o.vragen&&"bespreekvragen"].filter(Boolean);
 return`${V.length==VAK.length?"Alle vakken":V.join(", ")}, ${gem(P.met)}meting ${P.jaar}: ${d.join(", ")}`+jarenSom(P.jaar)}
// rapport maken met vaste instellingen (ook bij 'Opnieuw downloaden'); S.k is direct daarna weer zoals het was
function rapMaak(s){const k0={vak:S.k.vak,met:S.k.met,jaar:S.k.jaar,mb:S.k.mb};
 if(s){if(VAK.includes(s.vak))S.k.vak=s.vak;if(MET.includes(s.met))S.k.met=s.met;if(JAREN.includes(s.jaar))S.k.jaar=s.jaar;S.k.mb=!!s.mb}
 RAPP={...RDEF,...(s?.o||keuze("rapport",RDEF))};let p;try{p=exp("alles")}finally{Object.assign(S.k,k0);RAPP=null}return p}
// ---------- keuzevenster ----------
function kvClose(){document.getElementById("kv")?.remove()}
function kvOpen(w){kvClose();const isR=w=="rapport",DG=isR?dwarsGr():[...new Set(VAK.flatMap(v=>pptDwarsGr(S.k.jaar,v,S.k.met)))].sort((a,b)=>a-b),J=printJaren(S.k.jaar);
 const def=isR?RDEF:PPT_DEF,o=keuze(isR?"rapport":"ppt",def),ref=isR?S.k.vak!==DMT:true;
 let pv=null;if(!isR){try{pv=JSON.parse(localStorage.getItem(kKey("ppt-vak"))||"null")}catch(e){}}const pvak=Array.isArray(pv)&&pv.some(v=>VAK.includes(v))?pv:[...VAK];
 const opt=isR?[["school","School in één oogopslag","schoolgemiddelde door de jaren en alle groepen van dit schooljaar naast elkaar"],["groep","Groep door de jaren: alle groepen","groep 3 tot en met 8, elk met de vorige schooljaren"],["cohort","Cohort: alle groepen","dezelfde leerlingen volgen, voor elke huidige groep"],...(DG.length?[["dwars","Dwarsdoorsnede: alle leerjaren met parallelgroepen",DG.map(g=>"groep "+g).join(", ")]]:[]),...(ref?[["ref","Referentieniveaus","groep 6, 7 en 8: 1F, 2F en 1S"]]:[])]
  :[["school","Trend van de school","per vak het schoolgemiddelde en de niveaus door de jaren"],["groepen","Groepen vergelijken","per vak alle groepen van dit schooljaar naast elkaar en per groep de vorige schooljaren"],...(DG.length?[["dwars","Dwarsdoorsnede","parallelgroepen vergeleken: "+DG.map(g=>"groep "+g).join(", ")]]:[]),["ref","Referentieniveaus","1F, 2F en 1S in groep 6, 7 en 8 (niet bij technisch lezen)"],["vragen","Bespreekvragen","de vragen van de schoolbespreking (Normen)"]];
 const wrap=document.createElement("div");wrap.className="fbwrap";wrap.id="kv";
 wrap.innerHTML=`<div class="fbbox" role="dialog" aria-modal="true" aria-labelledby="kv-t"><h2 id="kv-t">${isR?"Volledig rapport (PDF)":"Teambespreking (PowerPoint)"}</h2>
<p class="note">${isR?esc(S.k.vak)+", "+metSom(S.k.met,S.k.mb):"Schoolbespreking over de gekozen vakken,"} ${esc(S.k.jaar)}. Grafieken door de jaren: ${J.length>1?`${J[0]} tot en met ${J.at(-1)}`:J[0]||S.k.jaar} (alle schooljaren met gegevens, maximaal 5).</p>
${isR?"":`<fieldset class="kvset kvrow"><legend class="fbl">Meting</legend>${MET.map(mm=>`<label class="check"><input type="radio" name="kv-met" value="${mm}"${mm==S.k.met?" checked":""}><span><b>${gem(mm)}meting</b></span></label>`).join("")}<span class="note">Groep 8 heeft altijd de begintoets (B8).</span></fieldset>
<fieldset class="kvset kvrow"><legend class="fbl">Vakken</legend>${VAK.map(v=>`<label class="check"><input type="checkbox" data-kvv="${esc(v)}"${pvak.includes(v)?" checked":""}><span><b>${esc(v)}</b></span></label>`).join("")}</fieldset>`}
<fieldset class="kvset"><legend class="fbl">Wat wil je ${isR?"in het rapport":"in de PowerPoint"}?</legend>${opt.map(([k,t,u])=>`<label class="check"><input type="checkbox" data-kv="${k}"${o[k]?" checked":""}><span><b>${t}</b><br><span class="note">${esc(u)}</span></span></label>`).join("")}</fieldset>
${isR?`<p class="note">Groepen, cohorten en de dwarsdoorsnede gaan altijd over alle groepen of over geen enkele.</p>`:`<p class="note">Eerst alle vakken in één oogopslag, daarna per vak een eigen deel met een scheidingsdia.</p>`}
<p id="kv-out" class="out" role="status"></p>
<div class="fbact"><button class="btn p" id="kv-go" type="button">${isR?"Download PDF":"Download PowerPoint"}</button>${isR?`<button class="btn" id="kv-pv" type="button">Voorbeeld</button>`:""}<button class="btn" id="kv-x" type="button">Annuleren</button></div></div>`;
 document.body.append(wrap);const get=()=>{const r={...def};for(const k in def){const c=wrap.querySelector(`[data-kv="${k}"]`);r[k]=c?c.checked:o[k]}return r};
 const vks=()=>VAK.filter(v=>wrap.querySelector(`[data-kvv="${CSS.escape(v)}"]`)?.checked),mtg=()=>wrap.querySelector('input[name="kv-met"]:checked')?.value||S.k.met;
 const chk=()=>{const any=[...wrap.querySelectorAll("[data-kv]")].some(c=>c.checked),vv=isR||vks().length>0;$("kv-go").disabled=!any||!vv;$("kv-out").textContent=!vv?"Kies minstens één vak.":any?"":"Kies minstens één onderdeel."};chk();
 wrap.addEventListener("change",chk);wrap.addEventListener("click",e=>{if(e.target==wrap)kvClose()});wrap.addEventListener("keydown",e=>{if(e.key=="Escape")kvClose()});
 $("kv-x").onclick=kvClose;
 if(isR)$("kv-pv").onclick=()=>{const o2=get();keuzeBewaar("rapport",o2);kvClose();RAPP=o2;try{preview("alles")}finally{RAPP=null}};
 $("kv-go").onclick=async()=>{const o2=get();keuzeBewaar(isR?"rapport":"ppt",o2);
  if(isR){kvClose();RAPP=o2;try{await exp("alles")}finally{RAPP=null}}
  else{const b=$("kv-go"),V=vks();try{localStorage.setItem(kKey("ppt-vak"),JSON.stringify(V))}catch(e){}await exportPptx(b,{vakken:V,met:mtg(),jaar:S.k.jaar,o:o2});kvClose()}};
 wrap.querySelector("input,button")?.focus()}
document.addEventListener("click",e=>{const b=e.target.closest('#m button[data-x="alles"],#m button[data-ppt]');if(!b)return;e.preventDefault();e.stopPropagation();kvOpen(b.dataset.ppt?"ppt":"rapport")},true);
// ---------- laatste downloads (Start) ----------
let DLS=null;const DLN={"rapport-pdf":"Volledig rapport (PDF)","groepsanalyse-pdf":"Groepsanalyse (PDF)","teambespreking-pptx":"Teambespreking (PowerPoint)"};
function dlLoad(force){if(DLS&&!force)return;if(!DLS)DLS=[];api("downloads").then(d=>{DLS=d.downloads||[];if(tab=="start"&&!document.getElementById("kv"))show()},()=>{})}
const dlWanneer=t=>{const d=new Date(String(t).replace(" ","T"));return isNaN(d)?t:d.toLocaleDateString("nl-NL",{day:"numeric",month:"short"})+", "+d.toLocaleTimeString("nl-NL",{hour:"2-digit",minute:"2-digit"})};
function dlBlock(){dlLoad();if(!DLS||!DLS.length)return`<section class="dlr"><h2>Laatste downloads</h2><p class="note">Nog geen downloads. Als iemand van het team een rapport, groepsanalyse of PowerPoint maakt, staat die hier en kun je hem met één klik opnieuw maken met de actuele gegevens.</p></section>`;
 return`<section class="dlr"><h2>Laatste downloads</h2><p class="note">Opnieuw downloaden maakt het document opnieuw met dezelfde keuzes en de gegevens van nu.</p><ul class="dll">${DLS.slice(0,5).map((d,i)=>`<li><div><b>${esc(DLN[d.kind]||d.kind)}</b><br>${esc(d.summary)}<br><span class="note">${esc(d.name||"Onbekend")} · ${esc(dlWanneer(d.created_at))}</span></div><button class="btn" data-dlr="${i}" aria-label="Opnieuw downloaden: ${esc(DLN[d.kind]||d.kind)}, ${esc(d.summary)}">Opnieuw downloaden</button></li>`).join("")}</ul></section>`}
{const _st=start;start=function(){return _st()+dlBlock()}}
document.addEventListener("click",async e=>{const b=e.target.closest("button[data-dlr]");if(!b)return;const d=DLS?.[+b.dataset.dlr];if(!d)return;const s=d.settings||{};
 if(d.kind=="rapport-pdf"){const old=b.textContent;b.disabled=true;b.textContent="Bezig…";try{await rapMaak(s)}finally{b.disabled=false;b.textContent=old}}
 else if(d.kind=="groepsanalyse-pdf")await exportGa(b,s.which=="all"?"all":"one",s);
 else if(d.kind=="teambespreking-pptx")await exportPptx(b,{vakken:s.vakken,met:s.met,jaar:s.jaar,o:{...PPT_DEF,...(s.o||{})}})});
window.__t.rapModels=rapModels;window.__t.DLS=()=>DLS;window.__t.setSLogo=setSLogo;window.__t.makePdf2=w=>makePdf(w);window.__t.venster=j=>venster(j);window.__t.printJaren=printJaren;window.__t.cohorten=cohorten;

// ---------- Groepsbespreking: bespreekformulier van de groepsanalyse (pagina 2) instellen ----------
// Vier vaste rubrieken (kopjes niet aan te passen) met vragen. Alles staat standaard ingevuld; de school kan de vragen aanpassen, toevoegen, verplaatsen en verwijderen.
// Alleen directie en IB (de rest ziet Instellingen niet; de server weigert opslaan voor leerkrachten).
// {volgende meting} wordt bij het printen ingevuld: "eindmeting", "volgende middenmeting" of bij groep 8 "doorstroomtoets".
// Opslag: S.i.gb = {v:2, r:[4 koppen, "" = standaard], q?:[{s,rub,q,h,tab,th,rows}]}; zonder q gelden de standaardvragen.
const GB_RUB=["Signaleren","Verklaren","Onderwijskeuzes maken","Concretiseren"];
// vaste hulpvraag per rubriek, onder het kopje in Instellingen en op het formulier
const GB_RUB_H=["Kijk eerst naar de groep als geheel: de cijfers, nog zonder namen.","Wie zitten er achter de score, en wat in ons onderwijs verklaart het?","Wat doen we anders, voor wie, en met welk doel?","Wie doet wat, wanneer, en hoe zien we of het werkt?"];
const GB_DEF=[
 {s:0,rub:0,q:"Wat valt op in de resultaten van de groep, en herken je dat in de klas?",h:"Kijk naar de groei sinds de vorige meting en naar de norm.",tab:false,th:[],rows:0},
 {s:1,rub:0,q:"Zie je verschil tussen de vakken?",h:"Bijvoorbeeld wel groei bij rekenen, maar niet bij begrijpend lezen.",tab:false,th:[],rows:0},
 {s:2,rub:1,q:"Welke leerlingen zitten er achter deze score?",h:"Wie groeit sterk, wie blijft achter, wie verrast je? Alleen op papier, niet in de app.",tab:true,th:["Leerling","Niveau","Wat zien we?","Wat heeft de leerling nodig?"],rows:4},
 {s:3,rub:1,q:"Hoe verklaar je wat je ziet?",h:"Instructie, leertijd, aanbod, groepssamenstelling. Wat werkte wel en wat niet?",tab:false,th:[],rows:0},
 {s:4,rub:2,q:"Wat doe je tot de {volgende meting} anders in de klas?",h:"Instructie, groepering, weekrooster.",tab:false,th:[],rows:0},
 {s:5,rub:2,q:"Welke leerlingen krijgen extra ondersteuning of verrijking, en hoe?",h:"",tab:false,th:[],rows:0},
 {s:6,rub:2,q:"Wat heb je nodig van de IB'er, een collega of de directie?",h:"",tab:false,th:[],rows:0},
 {s:7,rub:3,q:"Welke afspraken maken we?",h:"Klein en concreet: wie doet wat, en wanneer is het klaar?",tab:true,th:["Actie","Wie","Wanneer","Klaar"],rows:4},
 {s:8,rub:3,q:"Wanneer kijken we of het werkt, en welke leerlingen komen in de leerlingbespreking?",h:"Bij de {volgende meting}, eventueel met een tussenmeting.",tab:false,th:[],rows:0}];
const GB_W={2:[40,18,62,62],7:[92,36,30,24]}; // kolombreedtes (mm) van de standaardtabellen
const GB_NEWTH=["Onderwerp","Wat zien we?","Wat doen we?"];
const GB_LIM={q:160,h:200,th:40,r:60,perRub:4,tot:10};
const gbClean=v=>String(v==null?"":v).replace(/<[^>]*>/g,"").replace(/[\u0000-\u001f\u007f<>]/g,"").trim();
const gbCopy=x=>JSON.parse(JSON.stringify(x));
// één vraag netjes maken (ook voor gegevens van de server of oude opslag)
function gbItem(o){if(!o||typeof o!="object")return null;const s=Number.isInteger(o.s)&&GB_DEF[o.s]?o.s:-1,rub=s>=0?GB_DEF[s].rub:Math.max(0,Math.min(3,+o.rub|0));
 const q=gbClean(o.q).slice(0,GB_LIM.q)||(s>=0?GB_DEF[s].q:"");if(!q)return null;const tab=!!o.tab;
 let th=[],rows=0;if(tab){th=(Array.isArray(o.th)?o.th:[]).slice(0,4).map((t,k)=>gbClean(t).slice(0,GB_LIM.th)||"Kolom "+(k+1));while(th.length<2)th.push("Kolom "+(th.length+1));rows=Math.max(3,Math.min(6,+o.rows||4))}
 return{s,rub,q,h:gbClean(o.h).slice(0,GB_LIM.h),tab,th,rows}}
// de vragenlijst zoals die nu geldt (standaard, opgeslagen, of omgezet uit de oude opslag met 5 vragen)
function gbList(){const G=S.i.gb;let L=gbCopy(GB_DEF);
 if(G&&typeof G=="object"){
  if(G.v==2&&Array.isArray(G.q))L=G.q.map(gbItem).filter(Boolean);
  else if(G.v!=2&&Array.isArray(G.q)){G.q.slice(0,5).forEach((x,i)=>{if(!Array.isArray(x))return;const a=gbClean(x[0]).slice(0,GB_LIM.q),b=gbClean(x[1]).slice(0,GB_LIM.h);if(a)L[i].q=a;if(b)L[i].h=b});
   if(Array.isArray(G.th))G.th.slice(0,4).forEach((t,k)=>{t=gbClean(t).slice(0,GB_LIM.th);if(t)L[2].th[k]=t})}}
 const out=[],per=[0,0,0,0];for(let r=0;r<4;r++)for(const x of L)if(x.rub==r&&per[r]<GB_LIM.perRub&&out.length<GB_LIM.tot){per[r]++;out.push(x)}return out}
function gbHeads(){return GB_RUB.slice()}
function gbSet(L,H){const r=H.map((t,k)=>t==GB_RUB[k]?"":t),dflt=JSON.stringify(L)==JSON.stringify(GB_DEF);
 if(dflt&&!r.some(Boolean))delete S.i.gb;else S.i.gb={v:2,r,...(dflt?{}:{q:L})}}
const gbAangepast=x=>x.s>=0&&JSON.stringify(x)!=JSON.stringify(GB_DEF[x.s]);
const gbVM=(b8,cm)=>b8?"doorstroomtoets":cm=="Eind"?"volgende middenmeting":"eindmeting";
// voor de PDF: koppen en vragen met de volgende meting ingevuld, plus kolombreedtes per tabel
function gbQuestions(b8,cm){const vm=gbVM(b8,cm),f=t=>t.replace(/\{volgende meting\}/g,vm);
 return{r:gbHeads(),rh:GB_RUB_H.slice(),q:gbList().map(x=>({...x,q:f(x.q),h:f(x.h),w:x.tab?(GB_W[x.s]&&GB_W[x.s].length==x.th.length?GB_W[x.s]:x.th.map(()=>182/x.th.length)):null}))}}
const gbTag=x=>x.s<0?`<span class="tag">toegevoegd</span>`:gbAangepast(x)?`<span class="tag no">aangepast</span>`:`<span class="note">standaard</span>`;
function gbQ(x,i,L){const same=L.filter(y=>y.rub==x.rub),p=same.indexOf(x),n=L.indexOf(x)+1;
 return`<div class="gbq" data-gbi="${i}"><div class="gbh"><b>Vraag ${n}</b> <span class="gbtag">${gbTag(x)}</span><span class="gbb">
${x.s>=0?`<button type="button" class="btn sm" data-gbact="std:${i}"${gbAangepast(x)?"":" hidden"}>Standaard</button>`:""}
<button type="button" class="btn sm" data-gbact="up:${i}"${p==0?" disabled":""} aria-label="Vraag ${n} omhoog">↑</button><button type="button" class="btn sm" data-gbact="down:${i}"${p==same.length-1?" disabled":""} aria-label="Vraag ${n} omlaag">↓</button>
<button type="button" class="btn sm" data-gbact="del:${i}">Verwijderen</button></span></div>
<label>Vraag<input data-gbf="${i}:q" maxlength="${GB_LIM.q}" value="${esc(x.q)}"></label>
<label>Hulptekst<input data-gbf="${i}:h" maxlength="${GB_LIM.h}" value="${esc(x.h)}" placeholder="(geen hulptekst)"></label>
<label class="gbtab"><input type="checkbox" data-gbf="${i}:tab"${x.tab?" checked":""}> Met tabel</label>
${x.tab?`<div class="gbtt"><label>Kolommen<select data-gbf="${i}:nc">${[2,3,4].map(c=>`<option${c==x.th.length?" selected":""}>${c}</option>`).join("")}</select></label>
<label>Rijen<select data-gbf="${i}:rows">${[3,4,5,6].map(c=>`<option${c==x.rows?" selected":""}>${c}</option>`).join("")}</select></label></div>
<div class="gbth"><span class="note">Kopjes van de kolommen</span>${x.th.map((t,k)=>`<input data-gbf="${i}:th:${k}" maxlength="${GB_LIM.th}" value="${esc(t)}" aria-label="Vraag ${n}, kolom ${k+1}">`).join("")}</div>`:""}</div>`}
function bespreking(){if(!CAN_EDIT)return"";const L=gbList(),H=gbHeads(),vol=L.length>=GB_LIM.tot,anders=!!S.i.gb;
 return`<section id="gbv"><h2>Groepsbespreking</h2><p>Zo ziet het bespreekformulier van de groepsanalyse (pagina 2) eruit. Alles staat al klaar; pas het alleen aan als jullie school anders werkt. Per rubriek kun je vragen toevoegen (hoogstens ${GB_LIM.perRub} per rubriek en ${GB_LIM.tot} in totaal) en per vraag kiezen of er een tabel bij hoort.</p>
<p class="note">Schrijf <b>{volgende meting}</b> waar de volgende meting moet komen; Groepskompas vult dan zelf "eindmeting", "volgende middenmeting" of bij groep 8 "doorstroomtoets" in. Past het formulier net niet op één pagina, dan worden de tabellen eerst iets korter (minstens 3 rijen); anders loopt het door op een volgende pagina.</p>
${H.map((h,k)=>{const R=L.filter(x=>x.rub==k);return`<div class="gbr"><div class="gbrh"><h3 class="gbrt">${k+1}. ${esc(h)}</h3></div><p class="note gbrhv">${esc(GB_RUB_H[k])}</p>
${R.length?R.map(x=>gbQ(x,L.indexOf(x),L)).join(""):`<p class="note">Geen vragen in deze rubriek; de rubriek komt dan niet op het formulier.</p>`}
<button type="button" class="btn sm gbadd" data-gbact="add:${k}"${R.length>=GB_LIM.perRub||vol?" disabled":""}>+ Vraag toevoegen</button></div>`}).join("")}
<p><button type="button" class="btn" data-gbact="all" id="gb-all"${anders?"":" disabled"}>Alles terugzetten naar standaard</button></p></section>`}
// labels en knoppen bijwerken zonder elementen te vervangen (een klik op een knop direct na het typen blijft zo werken)
function gbSync(){const L=gbList(),H=gbHeads();L.forEach((x,i)=>{const w=document.querySelector(`#gbv [data-gbi="${i}"]`);if(!w)return;const t=w.querySelector(".gbtag"),h=gbTag(x);if(t&&t.innerHTML!=h)t.innerHTML=h;const b=w.querySelector(`[data-gbact="std:${i}"]`);if(b)b.hidden=!gbAangepast(x)});
 H.forEach((h,k)=>{const t=$("gbrt-"+k),a=h!=GB_RUB[k];if(t)t.innerHTML=a?`<span class="tag no">aangepast</span>`:"";const b=document.querySelector(`#gbv [data-gbact="rstd:${k}"]`);if(b)b.hidden=!a});const A=$("gb-all");if(A)A.disabled=!S.i.gb}
// alleen dit onderdeel opnieuw tekenen, zodat de pagina niet verspringt
function gbRedraw(focus){const s=$("gbv");if(!s)return show();s.outerHTML=bespreking();if(focus){const e=document.querySelector(`#gbv [data-gbact="${focus}"]:not([disabled])`)||document.querySelector(`#gbv [data-gbf^="${focus}"]`);if(e)e.focus()}}
$("m").addEventListener("change",e=>{const t=e.target,D=t.dataset;if((D.gbf==null&&D.gbr==null)||!CAN_EDIT)return;
 const L=gbList(),H=gbHeads();let focus="";
 if(D.gbr!=null){const k=+D.gbr,v=gbClean(t.value).slice(0,GB_LIM.r);H[k]=v||GB_RUB[k];t.value=H[k]}
 else{const[a,f,c]=D.gbf.split(":"),x=L[+a];if(!x)return;
  if(f=="q"){const v=gbClean(t.value).slice(0,GB_LIM.q);x.q=v||(x.s>=0?GB_DEF[x.s].q:"Nieuwe vraag");t.value=x.q}
  else if(f=="h"){x.h=gbClean(t.value).slice(0,GB_LIM.h);t.value=x.h}
  else if(f=="tab"){x.tab=t.checked;if(x.tab){const d=x.s>=0&&GB_DEF[x.s].tab?GB_DEF[x.s]:null;x.th=d?[...d.th]:[...GB_NEWTH];x.rows=d?d.rows:4}else{x.th=[];x.rows=0}focus=a+":tab"}
  else if(f=="nc"){const n=+t.value;const d=x.s>=0&&GB_DEF[x.s].tab?GB_DEF[x.s].th:GB_NEWTH;while(x.th.length<n)x.th.push(d[x.th.length]||"Kolom "+(x.th.length+1));x.th=x.th.slice(0,n);focus=a+":nc"}
  else if(f=="rows"){x.rows=Math.max(3,Math.min(6,+t.value||4))}
  else if(f=="th"){const k=+c,v=gbClean(t.value).slice(0,GB_LIM.th);x.th[k]=v||(x.s>=0&&GB_DEF[x.s].th[k]&&GB_DEF[x.s].th.length==x.th.length?GB_DEF[x.s].th[k]:"Kolom "+(k+1));t.value=x.th[k]}}
 gbSet(L,H);save();
 // tabel aan/uit en aantal kolommen: opnieuw tekenen; tekst: alleen de labels bijwerken
 if(focus)gbRedraw(focus);else gbSync()});
$("m").addEventListener("click",e=>{const b=e.target.closest("#gbv [data-gbact]");if(!b||!CAN_EDIT||b.disabled)return;
 const ae=document.activeElement;if(ae&&ae.dataset&&(ae.dataset.gbf!=null||ae.dataset.gbr!=null)&&ae.type!="checkbox")ae.blur(); // eerst de lopende invoer verwerken
 const[act,v]=b.dataset.gbact.split(":"),L=gbList(),H=gbHeads();let focus="";
 if(act=="all"){if(!confirm("Alle rubrieken en vragen terugzetten naar de standaard? Eigen vragen worden verwijderd."))return;delete S.i.gb;save();gbRedraw();return}
 if(act=="rstd"){H[+v]=GB_RUB[+v]}
 else if(act=="add"){const k=+v,R=L.filter(x=>x.rub==k);if(R.length>=GB_LIM.perRub||L.length>=GB_LIM.tot)return;const at=R.length?L.indexOf(R[R.length-1])+1:L.filter(x=>x.rub<k).length;
  L.splice(at,0,{s:-1,rub:k,q:"Nieuwe vraag",h:"",tab:false,th:[],rows:0});gbSet(L,H);save();gbRedraw();const n=document.querySelector(`#gbv [data-gbf="${at}:q"]`);if(n){n.focus();n.select()}return}
 else{const i=+v,x=L[i];if(!x)return;const same=L.filter(y=>y.rub==x.rub),p=same.indexOf(x);
  if(act=="std")L[i]=gbCopy(GB_DEF[x.s]);
  else if(act=="del"){if(!confirm(`"${x.q}" verwijderen?`))return;L.splice(i,1)}
  else if(act=="up"||act=="down"){const o=same[p+(act=="up"?-1:1)];if(!o)return;const j=L.indexOf(o);L[i]=o;L[j]=x;focus=act+":"+j}}
 gbSet(L,H);save();gbRedraw(focus)});
window.__t.gbQuestions=gbQuestions;window.__t.gbList=gbList;

// ---------- schoolbespreking: dezelfde vier vaste rubrieken als de groepsbespreking, met eigen vragen ----------
// Opslag: S.i.sb = {q:[{s,rub,q,h}]} (s = index van een standaardvraag of -1); zonder sb gelden de standaardvragen.
const SB_DEF=[
 {s:0,rub:0,q:"Welke groepen en vakgebieden liggen op koers voor onze ambitie?",h:""},
 {s:1,rub:0,q:"Waar zien we onvoldoende groei of opvallende verschillen tussen groepen?",h:""},
 {s:2,rub:0,q:"Zien we een patroon door de school heen?",h:"Bijvoorbeeld een dip in dezelfde leerjaren of bij hetzelfde vak."},
 {s:3,rub:1,q:"Past wat we zien bij onze visie op goed onderwijs?",h:""},
 {s:4,rub:1,q:"Worden onze kwaliteitskaarten in alle groepen op dezelfde manier uitgevoerd?",h:""},
 {s:5,rub:1,q:"Krijgt de brede basisgroep voldoende instructie, oefentijd en feedback?",h:""},
 {s:6,rub:1,q:"Worden sterke leerlingen voldoende verdiepend en uitdagend bediend?",h:""},
 {s:7,rub:1,q:"Laten de resultaten nog dezelfde ondersteuningsbehoeften zien als waar nu op wordt ingezet?",h:"Kijk naar de ondersteuning die de zwakste leerlingen nu krijgen."},
 {s:8,rub:2,q:"Wat moet er in het basisaanbod voor de hele school veranderen voor de komende periode?",h:""},
 {s:9,rub:2,q:"Welke groepen leerlingen hebben aanvullende ondersteuning of verrijking nodig?",h:""},
 {s:10,rub:2,q:"Welke kwaliteitskaarten moeten worden bijgewerkt, of welke nieuwe zijn er nodig?",h:""},
 {s:11,rub:2,q:"Op welk gebied heeft het team meer kennis nodig?",h:""},
 {s:12,rub:3,q:"Welke bijscholing of cursus heeft het team nodig, en hoe kunnen we komend schooljaar de studiedagen invullen?",h:""},
 {s:13,rub:3,q:"Wie is eigenaar van welke actie, en wanneer kijken we terug?",h:""},
 {s:14,rub:3,q:"Wat nemen we op in het jaarplan of schoolplan?",h:""}];
// vaste hulpvraag per rubriek voor de schoolbespreking: de school als geheel
const SB_RUB_H=["Kijk naar de school als geheel: patronen door de leerjaren en vakken heen.","Wat zegt dit over onze visie, ons aanbod en de uitvoering in de groepen?","Wat passen we schoolbreed aan: aanbod, afspraken en kennis van het team?","Wat zetten we in het jaarplan: wie, wat, wanneer, en hoe kijken we terug?"];
const SB_LIM={q:160,h:200,perRub:5,tot:16};
function sbItem(o){if(!o||typeof o!="object")return null;const s=Number.isInteger(o.s)&&SB_DEF[o.s]?o.s:-1,rub=s>=0?SB_DEF[s].rub:Math.max(0,Math.min(3,+o.rub|0));
 const q=gbClean(o.q).slice(0,SB_LIM.q)||(s>=0?SB_DEF[s].q:"");if(!q)return null;return{s,rub,q,h:gbClean(o.h).slice(0,SB_LIM.h)}}
function sbList(){const G=S.i.sb;let L=gbCopy(SB_DEF);if(G&&Array.isArray(G.q))L=G.q.map(sbItem).filter(Boolean);
 const out=[],per=[0,0,0,0];for(let r=0;r<4;r++)for(const x of L)if(x.rub==r&&per[r]<SB_LIM.perRub&&out.length<SB_LIM.tot){per[r]++;out.push(x)}return out}
function sbSet(L){if(JSON.stringify(L)==JSON.stringify(SB_DEF))delete S.i.sb;else S.i.sb={q:L}}
const sbAangepast=x=>x.s>=0&&(x.q!=SB_DEF[x.s].q||x.h!=SB_DEF[x.s].h);
const sbTag=x=>x.s<0?`<span class="tag">toegevoegd</span>`:sbAangepast(x)?`<span class="tag no">aangepast</span>`:`<span class="note">standaard</span>`;
function sbQ(x,i,L){const same=L.filter(y=>y.rub==x.rub),p=same.indexOf(x),n=i+1;
 return`<div class="gbq" data-sbi="${i}"><div class="gbh"><b>Vraag ${n}</b> <span class="gbtag">${sbTag(x)}</span><span class="gbb">
${x.s>=0?`<button type="button" class="btn sm" data-sbact="std:${i}"${sbAangepast(x)?"":" hidden"}>Standaard</button>`:""}
<button type="button" class="btn sm" data-sbact="up:${i}"${p==0?" disabled":""} aria-label="Vraag ${n} omhoog">↑</button><button type="button" class="btn sm" data-sbact="down:${i}"${p==same.length-1?" disabled":""} aria-label="Vraag ${n} omlaag">↓</button>
<button type="button" class="btn sm" data-sbact="del:${i}">Verwijderen</button></span></div>
<label>Vraag<input data-sbf="${i}:q" maxlength="${SB_LIM.q}" value="${esc(x.q)}"></label>
<label>Hulptekst<input data-sbf="${i}:h" maxlength="${SB_LIM.h}" value="${esc(x.h)}" placeholder="(geen hulptekst)"></label></div>`}
function schoolbespreking(){if(!CAN_EDIT)return"";const L=sbList(),vol=L.length>=SB_LIM.tot;
 return`<section id="sbv"><h2>Schoolbespreking</h2><p>De vragen voor de bespreking van de schoolresultaten, bijvoorbeeld met het team of het bestuur. Dezelfde vier rubrieken als bij de groepsbespreking. Per rubriek kun je vragen toevoegen (hoogstens ${SB_LIM.perRub} per rubriek).</p>
${GB_RUB.map((h,k)=>{const R=L.filter(x=>x.rub==k);return`<div class="gbr"><div class="gbrh"><h3 class="gbrt">${k+1}. ${esc(h)}</h3></div><p class="note gbrhv">${esc(SB_RUB_H[k])}</p>
${R.length?R.map(x=>sbQ(x,L.indexOf(x),L)).join(""):`<p class="note">Nog geen vragen in deze rubriek.</p>`}
<button type="button" class="btn sm gbadd" data-sbact="add:${k}"${R.length>=SB_LIM.perRub||vol?" disabled":""}>+ Vraag toevoegen</button></div>`}).join("")}
<p><button type="button" class="btn" data-sbact="all"${S.i.sb?"":" disabled"}>Alles terugzetten naar standaard</button></p></section>`}
function sbRedraw(focus){const s=$("sbv");if(!s)return show();s.outerHTML=schoolbespreking();if(focus){const e=document.querySelector(`#sbv [data-sbact="${focus}"]:not([disabled])`)||document.querySelector(`#sbv [data-sbf^="${focus}"]`);if(e)e.focus()}}
$("m").addEventListener("change",e=>{const t=e.target,D=t.dataset;if(D.sbf==null||!CAN_EDIT)return;const L=sbList(),[a,f]=D.sbf.split(":"),x=L[+a];if(!x)return;
 if(f=="q"){x.q=gbClean(t.value).slice(0,SB_LIM.q)||(x.s>=0?SB_DEF[x.s].q:"Nieuwe vraag");t.value=x.q}else if(f=="h"){x.h=gbClean(t.value).slice(0,SB_LIM.h);t.value=x.h}
 sbSet(L);save();const w=document.querySelector(`#sbv [data-sbi="${a}"]`);if(w){w.querySelector(".gbtag").innerHTML=sbTag(x);const b=w.querySelector(`[data-sbact="std:${a}"]`);if(b)b.hidden=!sbAangepast(x)}const A=document.querySelector('#sbv [data-sbact="all"]');if(A)A.disabled=!S.i.sb});
$("m").addEventListener("click",e=>{const b=e.target.closest("#sbv [data-sbact]");if(!b||!CAN_EDIT||b.disabled)return;
 const ae=document.activeElement;if(ae&&ae.dataset&&ae.dataset.sbf!=null)ae.blur();
 const[act,v]=b.dataset.sbact.split(":"),L=sbList();let focus="";
 if(act=="all"){if(!confirm("Alle vragen van de schoolbespreking terugzetten naar de standaard? Eigen vragen worden verwijderd."))return;delete S.i.sb;save();sbRedraw();return}
 if(act=="add"){const k=+v,R=L.filter(x=>x.rub==k);if(R.length>=SB_LIM.perRub||L.length>=SB_LIM.tot)return;const at=R.length?L.indexOf(R[R.length-1])+1:L.filter(x=>x.rub<k).length;
  L.splice(at,0,{s:-1,rub:k,q:"Nieuwe vraag",h:""});sbSet(L);save();sbRedraw();const n=document.querySelector(`#sbv [data-sbf="${at}:q"]`);if(n){n.focus();n.select()}return}
 const i=+v,x=L[i];if(!x)return;const same=L.filter(y=>y.rub==x.rub),p=same.indexOf(x);
 if(act=="std")L[i]=gbCopy(SB_DEF[x.s]);else if(act=="del"){if(!confirm(`"${x.q}" verwijderen?`))return;L.splice(i,1)}
 else if(act=="up"||act=="down"){const o=same[p+(act=="up"?-1:1)];if(!o)return;const j=L.indexOf(o);L[i]=o;L[j]=x;focus=act+":"+j}
 sbSet(L);save();sbRedraw(focus)});
// voor de PowerPoint (teambespreking): rubrieken met hun vragen
function sbQuestions(){const L=sbList();return GB_RUB.map((h,k)=>({h,hv:SB_RUB_H[k],q:L.filter(x=>x.rub==k)})).filter(r=>r.q.length)}
window.__t.sbList=sbList;window.__t.sbQuestions=sbQuestions;

}
