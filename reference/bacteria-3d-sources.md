# Bacterial anatomy — 3D teaching model

Source consulted for `index.html`, `app.js` and `bacteria.js`:

**OpenStax, Microbiology, §3.3, “Unique Characteristics of Prokaryotic Cells”**
https://openstax.org/books/microbiology/pages/3-3-unique-characteristics-of-prokaryotic-cells

The page was retrieved and checked during implementation. The app uses original English and Simplified Chinese summaries and original geometry, not copied textbook images or paragraphs.

| Claim in presentation | Source section |
|---|---|
| Bacteria have cytoplasm, a plasma membrane, DNA and ribosomes; their DNA is not enclosed by a nuclear membrane | Opening comparison of prokaryotic and eukaryotic cells |
| Chromosomal DNA is concentrated in the nucleoid, a region rather than a membrane-bound nucleus | The Nucleoid |
| Some bacteria contain plasmids: small circular double-stranded DNA molecules separate from the chromosome | Plasmids; checked again 2 Nov 2026 |
| Ribosomes contain rRNA and proteins and synthesize proteins; bacterial ribosomes have two subunits | Ribosomes |
| Plasma membrane is selectively permeable and contains lipids and proteins | Plasma Membrane |
| Bacterial peptidoglycan wall contributes to shape and protection; simplified Gram-positive envelope has wall outside plasma membrane | Cell Wall, Figure 3.26 |
| Flagella enable motility through rotation and are not present in all bacteria | Filamentous Appendages; Flagella |
| Fimbriae and storage inclusions are possible bacterial structures, not universal features | Fimbriae and Pili; Inclusions |

## Explicit limits

- Generic illustrative bacillus; no species or exact dimensions claimed.
- Gram-positive envelope is simplified. The model does not attempt to show its molecular composition, teichoic acids or basal-body anatomy.
- The virtual cut removes envelope material while leaving the internal objects intact; it is not a physical histological section.
- The illustrative DNA winding is not a measured polymer conformation or a literal spatial distribution of bases.
- The single blue plasmid is an optional schematic example; its colour, size, placement and copy number are illustrative.
- Ribosome geometry, relative size, number and placement are illustrative; no PDB/mmCIF structure is being shown.
- Fimbriae, flagellum and inclusions are illustrative optional features. Their combination is not a species identification.
- The IPTG close-up uses the direct tac/LacI example documented below; the cell envelope remains a generic backdrop.
- Gentle ribosome displacement and DNA oscillation are illustrative motion, not molecular dynamics, diffusion, measured rates or a claim about a specific mechanism.

## IPTG induction — research checked 2 Nov 2026

**Illustrated claim:** IPTG binding to LacI reduces operator repression, allowing transcription of a plasmid-borne gene into mRNA and translation into a protein of interest.

### Sources

1. **Lewis et al. (1996).** “Crystal structure of the lactose operon repressor and its complexes with DNA and inducer.” *Science* 271:1247–1254. DOI: [10.1126/science.271.5253.1247](https://doi.org/10.1126/science.271.5253.1247). [PubMed abstract](https://pubmed.ncbi.nlm.nih.gov/8638105/) retrieved: structural evidence for operator-bound and IPTG-bound LacI. Abstract checked; no claim of full-paper access.
2. **Lewis (2005).** “The lac repressor.” *Comptes Rendus Biologies* 328:521–548. DOI: [10.1016/j.crvi.2005.04.004](https://comptes-rendus.academie-sciences.fr/biologies/articles/10.1016/j.crvi.2005.04.004/). Full online review retrieved: allosteric regulation, operator binding, natural allolactose versus IPTG, and regulatory complexity.
3. **Rosano & Ceccarelli (2014).** “Recombinant protein expression in Escherichia coli: advances and challenges.” *Frontiers in Microbiology* 5:172. DOI: [10.3389/fmicb.2014.00172](https://doi.org/10.3389/fmicb.2014.00172). [Full open-access review](https://pmc.ncbi.nlm.nih.gov/articles/PMC4029002/), especially **Promoter**, **Protein toxicity**, **Inclusion body formation** and **Protein inactivity**.
4. **OpenStax, Microbiology §11.4.** [Protein Synthesis (Translation)](https://openstax.org/books/microbiology/pages/11-4-protein-synthesis-translation). Online chapter retrieved: mRNA, ribosome and tRNA roles; directionality; concurrent bacterial transcription/translation; termination, recycling and folding.
5. **Kielkopf, Bauer & Urbatsch (2021).** “Expression of cloned genes in E. coli using IPTG-inducible promoters.” DOI: [10.1101/pdb.prot102137](https://doi.org/10.1101/pdb.prot102137). [Institutional abstract](https://researchconnect.suny.edu/en/publications/expression-of-cloned-genes-in-e-coli-using-iptg-inducible-promote/) retrieved as an additional cross-check of operator/repressor regulation. No experimental protocol is reproduced.
6. **OpenStax, Microbiology §11.3.** [RNA Transcription](https://openstax.org/books/microbiology/pages/11-3-rna-transcription). Online chapter retrieved: partial DNA unwinding, transcription bubble, one template strand, DNA unwinding ahead of polymerase and rewinding behind it (Elongation, Figure 11.11).

### Claim-to-source mapping

| Presentation claim / stage | Support |
|---|---|
| LacI binds operator DNA and represses transcription | 1, 2; 3, Promoter; 5 |
| IPTG binds LacI allosterically and lowers its affinity for operator DNA | 1, 2 |
| IPTG is not hydrolyzed by β-galactosidase; it is not a ribosome activator | 2; 3, Promoter; distinction between inducer regulation and translation in 4 |
| Repression is not necessarily absolute: basal/leaky expression can occur | 3, Promoter and Protein toxicity |
| A direct lac/tac-type expression cassette uses bacterial RNA polymerase | 3, Promoter; 5 |
| pET/T7 needs T7 RNA polymerase; DE3 hosts commonly supply its gene under chromosomal lacUV5 control | 3, Promoter and Third question: appropriate host |
| RNA polymerase makes mRNA; ribosomes use mRNA with tRNAs to assemble a polypeptide | 3, expression system description; 4, Protein synthesis machinery and Mechanism |
| Ribosome reads mRNA 5′→3′; peptide grows N→C | 4, Ribosomes and Elongation |
| Release factors terminate translation at stop codons; subunits are recycled | 4, Termination |
| Bacterial transcription and translation can overlap | 4, Ribosomes, Figures 11.13 and 11.16 |
| Expression does not guarantee correct folding, solubility or activity | 3, Troubleshooting; 4, Protein targeting, folding and modification |
| Transcription locally separates the two DNA strands without cutting open the circular plasmid; DNA rewinds behind polymerase | 6, opening explanation and Elongation; circular plasmid topology from §3.3 above |

### Architecture and deliberate simplifications

- **Chosen example:** a plasmid-borne gene under a tac-type promoter with a lac operator; LacI is supplied by the host or vector. This is a conceptual cassette, not a sequence-accurate vector map. Promoter, operator and coding-region marks follow transcriptional order around part of the ring, not actual lengths or spacing.
- **Not a species claim:** the mechanism is based on E. coli expression literature, but the existing simplified Gram-positive envelope is retained as a generic spatial backdrop. The close-up and source dialog state this explicitly; it must not be described as anatomically accurate E. coli.
- **Five learner-paced stages:** repression; IPTG binding followed by reduced operator occupancy; transcription; translation; release/folding. Each animation holds its endpoint. The sequence illustrates one representative event, not an irreversible or universally binary switch.
- IPTG starts inside the cell. Transport, inducer concentration, affinity constants, binding stoichiometry, DNA looping, LacI synthesis, tRNAs, translation factors, termination factors and protein degradation are omitted.
- One inducer icon and a four-lobed repressor are schematic, not molecular structures or a stoichiometric account. IPTG remains associated with the departing LacI icon; it does not move onto the promoter or ribosome.
- The amber RNA emerges from polymerase and is then displaced slightly for the translation view. A single ribosome and single product stand in for repeated expression; no yield is implied. Other internal geometry is hidden only in this close-up for legibility.
- Transcription and translation are shown in separate stages for comprehension, not because bacteria require a delay between them. The displayed protein fold is arbitrary and does not imply successful functional expression.
- Geometry, relative sizes, motion paths and four-second stage timing are teaching choices, not measured kinetics. No dose, culture condition or optimization protocol is supplied.
- The moving transcription bubble is enlarged to make unwinding visible. Both DNA backbones stay closed and continuous; the local helix is separated and restored behind the enzyme. Polymerase is translucent for visibility. The static transcription endpoint retains the bubble; advancing to translation restores the double helix. This is not a model of plasmid linearization, replication or DNA cleavage.
- NEB pages returned HTTP 403 and a Merck T7 page timed out; neither is used as verified evidence. The accessible sources above support the implemented mechanism.
