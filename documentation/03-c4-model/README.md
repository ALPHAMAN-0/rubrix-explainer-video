# C4 model: the explainer video project at four zoom levels

The C4 model shows a software architecture as a set of maps at different zoom levels, like a map app. Each level answers a different question. These diagrams are the single source for the architecture: the arc42 pages link here instead of copying the diagrams.

| Level | Diagram | Shows | Audience | Page |
|-------|---------|-------|----------|------|
| 1 | System Context | The project as one box, its people and the external systems it uses | Everyone | [01-system-context](01-system-context.md) |
| 2 | Container | The runnable parts (Studio, renderer, composition) and the data they read | Technical people | [02-container](02-container.md) |
| 3 | Component | The main parts inside the Explainer Composition | Developers | [03-component](03-component.md) |
| 4 | Code | Classes or entities of one component | Developers, only where it helps | [04-code](04-code.md) |
| + | Deployment | Where the parts run, and where the video is published | Developers, maintainers | [05-deployment](05-deployment.md) |

In C4, a "container" is anything that runs or stores data separately. Here the containers are the Remotion Studio, the Video Renderer, the Explainer Composition, the static assets, the timing data and the rendered MP4. They are not Docker containers.

## Legend

```mermaid
flowchart LR
    p(["<b>Person</b>"])
    s["<b>Software system</b><br/>this one"]
    c["<b>Container</b>"]
    k["<b>Component</b>"]
    x["<b>External system</b>"]
    d[("<b>Data store</b>")]
    classDef c4person fill:#08427b,stroke:#052e56,color:#ffffff
    classDef c4system fill:#1168bd,stroke:#0b4884,color:#ffffff
    classDef c4container fill:#438dd5,stroke:#2e6295,color:#ffffff
    classDef c4component fill:#85bbf0,stroke:#5d82a8,color:#000000
    classDef c4external fill:#999999,stroke:#6b6b6b,color:#ffffff
    class p c4person
    class s c4system
    class c,d c4container
    class k c4component
    class x c4external
```

## Notation rules

1. **Every element** shows its name, its type in brackets, its technology (for containers and components) and a one-line responsibility.
2. **Every arrow** points one way and has a label: a verb phrase plus the protocol or technology.
3. **Every diagram** has a heading that says its level and scope.
4. **At most about 15 to 20 elements** per diagram. Larger areas are split.
5. **Same names everywhere**: in these diagrams, in arc42, in the ADRs and in the RTM.
6. **Only what exists.** Every element and arrow is backed by code, configuration or the README. The grader is named only as the external subject of the video; the code has no link to it, so it does not appear as an arrow.
