# Pinned environment for e2e + screenshot tests (local and CI).
# Screenshots depend on fonts and the software WebGL rasterizer, so baselines are only valid
# when created and compared inside this image. Bump PLAYWRIGHT together with @playwright/test.
ARG PLAYWRIGHT=v1.66.0-noble
FROM mcr.microsoft.com/playwright:${PLAYWRIGHT}@sha256:34fd38488e4367bb217f88795119f8f07eb2822ee8684d7f24d3430945319bbe

# the node 24 of the image lags behind the security releases: pin the one of .nvmrc
ARG NODE_VERSION=24.24.0
ARG NODE_SHA256=dde10a3a9dc4b3a942ecd0aef322dd9ed3ad869eebe7988cfba8101efd6ea937
# keep in sync with `packageManager` in package.json
ARG PNPM_VERSION=12.29.0
RUN curl -fsSLo /tmp/node.tar.gz "https://nodejs.org/dist/v${NODE_VERSION}/node-v${NODE_VERSION}-linux-x64.tar.gz" \
	&& echo "${NODE_SHA256}  /tmp/node.tar.gz" | sha256sum -c - \
	&& mkdir -p /opt/node \
	&& tar -xzf /tmp/node.tar.gz -C /opt/node --strip-components=1 \
	&& rm /tmp/node.tar.gz \
	&& /opt/node/bin/npm install -g "pnpm@${PNPM_VERSION}"
ENV PATH=/opt/node/bin:$PATH
RUN node --version && pnpm --version
