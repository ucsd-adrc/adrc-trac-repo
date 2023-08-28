# syntax=docker/dockerfile:1

FROM golang:1.21 AS build

ENV APP_HOME /app
WORKDIR ${APP_HOME}

COPY go.mod go.sum ./

COPY ./cmd/ ./cmd
COPY ./pkg/ ./pkg
COPY ./vendor/ ./vendor
RUN CGO_ENABLED=0 go build -o adrc-api /app/cmd

# Deploy
FROM scratch
ENV APP_HOME /app
COPY --from=build ${APP_HOME}/adrc-api .
CMD [ "./adrc-api" ]