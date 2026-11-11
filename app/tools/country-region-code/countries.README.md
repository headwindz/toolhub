# Country data

`countries.json` is a reduced, transformed snapshot of
https://github.com/mledoze/countries/blob/master/countries.json, retrieved on
2026-11-12. It contains only fields used by this tool, sorted by country name.

The source and this adapted database are available under ODbL 1.0; see
`countries.LICENSE`. Keep the data attribution in the page when updating it.
The snapshot is bundled locally because REST Countries retired its public legacy API.

To refresh, download the upstream JSON and map the fields to the existing
`Country` interface, preserving numeric codes as strings and missing values as
`N/A` or empty strings as appropriate. Verify unique alpha-2 codes and known
entries before replacing the snapshot.
