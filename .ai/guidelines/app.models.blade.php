# App/Models guidelines

- Models are unguarded by default, so you can mass assign any attributes without needing to specify them in a `$fillable` property.
- **ALWAYS** cast all attributes.
- **ALWAYS** use uuids for primary keys, and use the trait `HasUuids`.
- **ALWAYS** type hint all properties and methods, properties must type hint whith property-read.



