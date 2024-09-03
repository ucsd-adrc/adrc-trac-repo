# syntax=docker/dockerfile:1

FROM golang:1.21 AS build

RUN apt-get install -y ca-certificates && update-ca-certificates

ENV APP_HOME /app
WORKDIR ${APP_HOME}

COPY go.mod go.sum ./

COPY ./cmd/ ./cmd
COPY ./pkg/ ./pkg
COPY ./vendor/ ./vendor
RUN CGO_ENABLED=0 go build -o adrc-api /app/cmd/api
RUN CGO_ENABLED=0 go build -o adrc-redcap /app/cmd/redcap

# Deploy
FROM scratch
ENV APP_HOME /app
COPY --from=build /etc/ssl/certs/ca-certificates.crt /etc/ssl/certs/
COPY --from=build ${APP_HOME}/adrc-api .
COPY --from=build ${APP_HOME}/adrc-redcap .
CMD [ "./adrc-api" ]