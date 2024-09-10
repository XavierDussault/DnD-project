## Architecture

We adopt the [Clean Architecture](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)

### Layer mapping

```
Api = Interface Adapters
Application = Use Cases
Domain = Entities
Infrastructure = Frameworks and Drivers
```

## Dev Contract

Keep presentation messages succinct. e.g. For not found resource (404):
`meeting not found`
