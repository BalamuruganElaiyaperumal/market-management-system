package com.market.management.dto;

import java.io.Serializable;
import java.util.List;

import lombok.Data;

@Data
public class OrderDeleteDTO implements Serializable {

    private static final long serialVersionUID = 1L;

    private Long orderId;

    private List<Long> orderItemIds;

}