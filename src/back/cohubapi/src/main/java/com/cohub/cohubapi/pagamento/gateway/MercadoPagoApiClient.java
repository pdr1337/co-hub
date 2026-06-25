package com.cohub.cohubapi.pagamento.gateway;

import com.cohub.cohubapi.common.exception.BadRequestException;
import com.fasterxml.jackson.annotation.JsonProperty;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestClientResponseException;

import java.util.UUID;

@Component
public class MercadoPagoApiClient implements MercadoPagoClient {

    private static final Logger LOG = LoggerFactory.getLogger(MercadoPagoApiClient.class);
    private final RestClient restClient;

    public MercadoPagoApiClient(
            RestClient.Builder restClientBuilder,
            @Value("${mercadopago.base-url:https://api.mercadopago.com}") String baseUrl,
            @Value("${mercadopago.access-token:}") String accessToken
    ) {
        this.restClient = restClientBuilder
                .baseUrl(baseUrl)
                .defaultHeader(HttpHeaders.AUTHORIZATION, "Bearer " + accessToken)
                .defaultHeader(HttpHeaders.CONTENT_TYPE, MediaType.APPLICATION_JSON_VALUE)
                .build();
    }

    @Override
    public MercadoPagoPaymentResponse createPayment(MercadoPagoPaymentRequest request) {
        try {
            MercadoPagoApiResponse response = restClient.post()
                    .uri("/v1/payments")
                    .header("X-Idempotency-Key", UUID.randomUUID().toString())
                    .body(request)
                    .retrieve()
                    .body(MercadoPagoApiResponse.class);

            if (response == null) {
                throw new BadRequestException("Resposta vazia do Mercado Pago.");
            }

            return new MercadoPagoPaymentResponse(
                    response.id() == null ? null : response.id().toString(),
                    response.status(),
                    response.statusDetail(),
                    response.paymentMethodId(),
                    response.paymentTypeId(),
                    response.transactionData() == null ? null : response.transactionData().qrCode(),
                    response.transactionData() == null ? null : response.transactionData().qrCodeBase64()
            );
        } catch (RestClientResponseException exception) {
            LOG.error("Mercado Pago returned error status={} body={}", exception.getStatusCode(), exception.getResponseBodyAsString());
            throw new BadRequestException("Mercado Pago recusou a requisicao de pagamento.");
        } catch (RestClientException exception) {
            LOG.error("Mercado Pago integration failure", exception);
            throw new BadRequestException("Falha ao processar pagamento com Mercado Pago.");
        }
    }

    private record MercadoPagoApiResponse(
            Long id,
            String status,
            @JsonProperty("status_detail")
            String statusDetail,
            @JsonProperty("payment_method_id")
            String paymentMethodId,
            @JsonProperty("payment_type_id")
            String paymentTypeId,
            @JsonProperty("transaction_data")
            TransactionData transactionData
    ) {
    }

    private record TransactionData(
            @JsonProperty("qr_code")
            String qrCode,
            @JsonProperty("qr_code_base64")
            String qrCodeBase64
    ) {
    }
}
