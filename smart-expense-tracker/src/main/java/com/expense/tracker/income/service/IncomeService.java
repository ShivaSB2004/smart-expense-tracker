
package com.expense.tracker.income.service;

import com.expense.tracker.income.dto.IncomeRequest;
import com.expense.tracker.income.dto.IncomeResponse;
import com.expense.tracker.income.entity.Income;
import com.expense.tracker.income.repository.IncomeRepository;
import com.expense.tracker.user.entity.User;
import com.expense.tracker.user.repository.UserRepository;

import java.time.LocalDate;
import java.time.YearMonth;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
public class IncomeService {

    private final IncomeRepository incomeRepository;
    private final UserRepository userRepository;

    public IncomeService(
            IncomeRepository incomeRepository,
            UserRepository userRepository) {

        this.incomeRepository = incomeRepository;
        this.userRepository = userRepository;
    }

    private User getCurrentUser() {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        if (authentication == null
                || !authentication.isAuthenticated()
                || "anonymousUser".equals(authentication.getPrincipal())) {

            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "Please log in first");
        }

        String email = authentication.getName();

        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.UNAUTHORIZED,
                        "User not found"));
    }

    private IncomeResponse mapToResponse(Income income) {

        return new IncomeResponse(
                income.getId(),
                income.getSource(),
                income.getAmount(),
                income.getDescription(),
                income.getIncomeDate(),
                income.getCreatedAt()
        );
    }

    @Transactional
    public IncomeResponse createIncome(IncomeRequest request) {

        User user = getCurrentUser();

        Income income = new Income();

        income.setSource(request.source().trim());
        income.setAmount(request.amount());
        income.setDescription(request.description());
        income.setIncomeDate(request.incomeDate());
        income.setUser(user);

        Income savedIncome = incomeRepository.save(income);

        return mapToResponse(savedIncome);
    }

    @Transactional(readOnly = true)
    public List<IncomeResponse> getAllIncome() {

        User user = getCurrentUser();

        return incomeRepository.findByUser(user)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<IncomeResponse> getIncomeByMonth(String month) {

        User user = getCurrentUser();

        YearMonth yearMonth;

        try {
            yearMonth = YearMonth.parse(month);
        } catch (Exception exception) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Invalid month. Use YYYY-MM format");
        }

        LocalDate startDate = yearMonth.atDay(1);
        LocalDate endDate = yearMonth.atEndOfMonth();

        return incomeRepository
                .findByUserAndIncomeDateBetween(user, startDate, endDate)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Transactional
    public IncomeResponse updateIncome(Long id, IncomeRequest request) {

        User user = getCurrentUser();

        Income income = incomeRepository.findByIdAndUser(id, user)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Income record not found"));

        income.setSource(request.source().trim());
        income.setAmount(request.amount());
        income.setDescription(request.description());
        income.setIncomeDate(request.incomeDate());

        return mapToResponse(incomeRepository.save(income));
    }

    @Transactional
    public void deleteIncome(Long id) {

        User user = getCurrentUser();

        Income income = incomeRepository.findByIdAndUser(id, user)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Income record not found"));

        incomeRepository.delete(income);
    }
}
